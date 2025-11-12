import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';
import { ReseñaUpload } from '@/lib/db-types';

export async function POST(request: Request) {
  try {
    const { id_alojamiento, id_huesped, calificacion, comentario }: ReseñaUpload = await request.json();

    if (!id_alojamiento || !id_huesped || !calificacion) {
      return NextResponse.json({ message: 'Faltan parámetros requeridos' }, { status: 400 });
    }

    const { rows } = await sql`
      INSERT INTO \"RESEÑAS\" (id_alojamiento, id_huesped, calificacion, comentario, fecha_creacion)
      VALUES (${id_alojamiento}, ${id_huesped}, ${calificacion}, ${comentario}, NOW())
      RETURNING *;
    `;

    return NextResponse.json({ review: rows[0] });
  } catch (error) {
    console.error('Error al crear la reseña:', error);
    return NextResponse.json({ message: 'Error al crear la reseña' }, { status: 500 });
  }
}
