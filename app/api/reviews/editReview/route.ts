import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { id_reseña, calificacion, comentario } = await request.json();

    if (!id_reseña || !calificacion) {
      return NextResponse.json({ message: 'Faltan parámetros requeridos' }, { status: 400 });
    }

    const { rows } = await sql`
      UPDATE \"RESEÑAS\"
      SET 
        calificacion = ${calificacion},
        comentario = ${comentario}
      WHERE id_reseña = ${id_reseña}
      RETURNING *;
    `;

    if (rows.length === 0) {
      return NextResponse.json({ message: 'No se encontró la reseña para actualizar' }, { status: 404 });
    }

    return NextResponse.json({ review: rows[0] });
  } catch (error) {
    console.error('Error al editar la reseña:', error);
    return NextResponse.json({ message: 'Error al editar la reseña' }, { status: 500 });
  }
}
