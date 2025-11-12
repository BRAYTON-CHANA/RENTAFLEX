import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const { rows } = await sql`
      SELECT r.*, u.nombre_usuario, a.titulo, a.calificacion_media
      FROM "RESEÑAS" r
      JOIN "USUARIOS" u ON r.id_huesped = u.id_usuario
      JOIN "ALOJAMIENTOS" a ON r.id_alojamiento = a.id_alojamiento
      ORDER BY RANDOM()
      LIMIT 9;
    `;

    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error al obtener las reseñas:', error);
    return NextResponse.json({ message: 'Error al obtener las reseñas' }, { status: 500 });
  }
}
