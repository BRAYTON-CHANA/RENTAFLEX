import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id_alojamiento = searchParams.get('id_alojamiento');

  if (!id_alojamiento) {
    return NextResponse.json({ message: 'Falta el parámetro id_alojamiento' }, { status: 400 });
  }

  const numericIdAlojamiento = parseInt(id_alojamiento, 10);

  if (isNaN(numericIdAlojamiento)) {
    return NextResponse.json({ message: 'Formato de ID inválido' }, { status: 400 });
  }

  try {
    const { rows } = await sql`
      SELECT r.*, u.nombre_usuario
      FROM "RESEÑAS" r
      JOIN "USUARIOS" u ON r.id_huesped = u.id_usuario
      WHERE r.id_alojamiento = ${numericIdAlojamiento};
    `;

    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error al obtener las reseñas:', error);
    return NextResponse.json({ message: 'Error al obtener las reseñas' }, { status: 500 });
  }
}
