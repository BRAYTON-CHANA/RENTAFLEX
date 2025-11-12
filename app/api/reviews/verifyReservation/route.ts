import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id_alojamiento = searchParams.get('id_alojamiento');
  const id_usuario = searchParams.get('id_usuario');

  if (!id_alojamiento || !id_usuario) {
    return NextResponse.json({ message: 'Faltan los parámetros id_alojamiento o id_usuario' }, { status: 400 });
  }

  const numericIdAlojamiento = parseInt(id_alojamiento, 10);
  const numericIdUsuario = parseInt(id_usuario, 10);

  if (isNaN(numericIdAlojamiento) || isNaN(numericIdUsuario)) {
    return NextResponse.json({ message: 'Formato de ID inválido' }, { status: 400 });
  }

  try {
    const { rows } = await sql`
      SELECT tiene_reserva(${numericIdAlojamiento}, ${numericIdUsuario}) as "hasReservation";
    `;
    const { hasReservation } = rows[0];
    return NextResponse.json({ hasReservation });
  } catch (error) {
    console.error('Error al verificar la reservación:', error);
    return NextResponse.json({ message: 'Error al verificar la reservación' }, { status: 500 });
  }
}
