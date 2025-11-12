import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function GET(
  request: Request, 
  { params }: { params: Promise<{ id: string }> } // params es una Promise
) {
  // Debemos await params antes de usar sus propiedades
  const { id } = await params;
  const numericId = parseInt(id, 10);

  if (isNaN(numericId)) {
    return NextResponse.json({ message: 'Invalid ID format' }, { status: 400 });
  }

  try {
    const alojamientoPromise = sql`
        SELECT 
            a.*, 
            u.nombre AS host_nombre, 
            u.apellido AS host_apellido, 
            u.fecha_creacion AS host_fecha_creacion
        FROM "ALOJAMIENTOS" a
        JOIN "USUARIOS" u ON a.id_host = u.id_usuario
        WHERE a.id_alojamiento = ${numericId};
    `;

    const imagenesPromise = sql`
        SELECT id_imagen, url, es_principal, public_id
        FROM "IMAGENES"
        WHERE id_alojamiento = ${numericId}
        ORDER BY es_principal DESC, id_imagen ASC;
    `;

    const reglasPromise = sql`
        SELECT dia_semana, disponible, precio_especial
        FROM "REGLAS_DISPONIBILIDAD"
        WHERE id_alojamiento = ${numericId};
    `;

    const bloqueosPromise = sql`
        SELECT id_bloqueo, fecha, motivo
        FROM "FECHAS_BLOQUEADAS"
        WHERE id_alojamiento = ${numericId};
    `;

    const reservasPromise = sql`
        SELECT *
        FROM "RESERVAS"
        WHERE id_alojamiento = ${numericId} AND estado = 'confirmada';
    `;
    
    const [alojamientoRes, imagenesRes, reglasRes, bloqueosRes, reservasRes] = await Promise.all([
        alojamientoPromise,
        imagenesPromise,
        reglasPromise,
        bloqueosPromise,
        reservasPromise
    ]);

    if (alojamientoRes.rows.length === 0) {
      return NextResponse.json({ message: 'Accommodation not found' }, { status: 404 });
    }

    const alojamiento = alojamientoRes.rows[0];

    // Correctly format dates in the results before sending
    const formattedBloqueos = bloqueosRes.rows.map(b => ({
      ...b,
      fecha: b.fecha.toISOString().split('T')[0],
    }));

    const responseData = {
        ...alojamiento,
        imagenes: imagenesRes.rows,
        reglas_disponibilidad: reglasRes.rows,
        fechas_bloqueadas: formattedBloqueos,
        reservas: reservasRes.rows,
    };

    return NextResponse.json(responseData, { status: 200 });

  } catch (error: any) {
    console.error(`API Error for accommodation ${numericId}:`, error);
    return NextResponse.json({ 
      message: 'Failed to fetch accommodation details', 
      error: error.message 
    }, { status: 500 });
  }
}