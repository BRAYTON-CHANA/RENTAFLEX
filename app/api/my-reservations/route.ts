
import { NextRequest, NextResponse } from 'next/server';
import sql from '@/lib/db';
import jwt from 'jsonwebtoken';
import { DecodedToken } from '@/lib/db-types';

export async function GET(request: NextRequest) {
  try {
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

    const userId = decoded.id;

    if (!userId) {
      return NextResponse.json({ message: 'User ID not found in token' }, { status: 400 });
    }

    const reservations = await sql`
      SELECT 
        r.id_reserva,
        r.fecha_entrada,
        r.fecha_salida,
        r.estado AS estado_reserva,
        a.titulo,
        a.ciudad,
        a.pais,
        p.monto_total,
        p.estado AS estado_pago,
        a.id_alojamiento
      FROM "RESERVAS" r
      JOIN "ALOJAMIENTOS" a ON r.id_alojamiento = a.id_alojamiento
      JOIN "PAGOS" p ON r.id_reserva = p.id_reserva
      WHERE r.id_huesped = ${userId}
    `;
    return NextResponse.json(reservations, { status: 200 });

  } catch (error) {
    console.error('Failed to fetch reservations:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ message: 'Failed to fetch reservations', error: errorMessage }, { status: 500 });
  }
}
