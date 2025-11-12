import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { id_reseña } = await request.json();

    if (!id_reseña) {
      return NextResponse.json({ message: 'Faltan parámetros requeridos' }, { status: 400 });
    }

    await sql`
      DELETE FROM \"RESEÑAS\"
      WHERE id_reseña = ${id_reseña};
    `;

    return NextResponse.json({ message: 'Reseña eliminada correctamente' });
  } catch (error) {
    console.error('Error al eliminar la reseña:', error);
    return NextResponse.json({ message: 'Error al eliminar la reseña' }, { status: 500 });
  }
}
