import { sql } from '@vercel/postgres';
import { NextResponse, NextRequest } from 'next/server';
import { ReservaUpload, PagoUpload, DecodedToken } from '@/lib/db-types';
import jwt from 'jsonwebtoken';

export async function POST(request: NextRequest) {
  try {
    // 1. Validar autenticación usando JWT
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Authorization header is missing or invalid' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];

    let decoded: DecodedToken;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_default_secret') as DecodedToken;
    } catch (error) {
      return NextResponse.json({ message: 'Invalid or expired token' }, { status: 401 });
    }

    const id_huesped = decoded.id;

    if (!id_huesped) {
      return NextResponse.json({ message: 'User ID not found in token' }, { status: 400 });
    }

    // 2. Obtener datos de la solicitud
    const { 
      id_alojamiento,
      fecha_entrada, 
      fecha_salida, 
      precio_total, 
      metodo_pago,
      referencia_transaccion
    } = await request.json();

    // Validación básica de datos
    if (!id_alojamiento || !fecha_entrada || !fecha_salida || !precio_total || !metodo_pago) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    // 3. Obtener comisión del alojamiento y calcular montos
    const alojamientoRes = await sql`
      SELECT comision_plataforma_porcentaje 
      FROM "ALOJAMIENTOS" 
      WHERE id_alojamiento = ${id_alojamiento};
    `;

    if (alojamientoRes.rows.length === 0) {
        return NextResponse.json({ message: 'Accommodation not found' }, { status: 404 });
    }
    
    const comision_porcentaje = alojamientoRes.rows[0].comision_plataforma_porcentaje;
    const comision_plataforma = (precio_total * comision_porcentaje);
    const monto_host = precio_total - comision_plataforma;

    // 4. Transacción Atómica
    const client = await sql.connect();

    try {
      await client.query('BEGIN');

      // Insertar en RESERVAS
      const reserva: ReservaUpload = {
        id_alojamiento: id_alojamiento,
        id_huesped: id_huesped,
        fecha_entrada: fecha_entrada,
        fecha_salida: fecha_salida,
        precio_total: precio_total,
        estado: 'confirmada',
        fecha_reserva: new Date().toISOString()
      };



      const reservaResult = await client.query(
        `INSERT INTO "RESERVAS" (id_alojamiento, id_huesped, fecha_entrada, fecha_salida, precio_total, estado, fecha_reserva)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING id_reserva;`,
        [reserva.id_alojamiento, reserva.id_huesped, reserva.fecha_entrada, reserva.fecha_salida, reserva.precio_total, reserva.estado, reserva.fecha_reserva]
      );
      
      const id_reserva = reservaResult.rows[0].id_reserva;

      // Insertar en PAGOS (manteniendo estados simples como antes)
      const pago: PagoUpload = {
        id_reserva: id_reserva,
        monto_total: precio_total,
        comision_plataforma: comision_plataforma,
        monto_host: monto_host,
        fecha_pago: new Date().toISOString(),
        metodo_pago: metodo_pago,
        estado: (metodo_pago === 'tarjeta' || metodo_pago === 'transferencia') 
          ? 'exitoso' 
          : 'pendiente',
        referencia_transaccion: referencia_transaccion, 
        comision_plataforma_aplicada_porcentaje: comision_porcentaje
      };
      
      await client.query(
        `INSERT INTO "PAGOS" (id_reserva, monto_total, comision_plataforma, monto_host, fecha_pago, metodo_pago, estado, referencia_transaccion, comision_plataforma_aplicada_porcentaje)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9);`,
        [pago.id_reserva, pago.monto_total, pago.comision_plataforma, pago.monto_host, pago.fecha_pago, pago.metodo_pago, pago.estado, pago.referencia_transaccion, pago.comision_plataforma_aplicada_porcentaje]
      );

      await client.query('COMMIT');
      
      client.release();

      // 5. Respuesta exitosa
      return NextResponse.json({ 
        message: 'Reservation created successfully', 
        id_reserva: id_reserva 
      }, { status: 201 });

    } catch (transactionError) {
      await client.query('ROLLBACK');
      client.release();
      console.error('Transaction Error:', transactionError);
      throw transactionError; 
    }

  } catch (error) {
    console.error('API Reservations Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ 
      message: 'Failed to create reservation', 
      error: errorMessage 
    }, { status: 500 });
  }
}