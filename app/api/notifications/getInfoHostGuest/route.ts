import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id_reserva = searchParams.get('id_reserva');

  if (!id_reserva) {
    return NextResponse.json({ message: 'Missing id_reserva parameter' }, { status: 400 });
  }

  const numericId = parseInt(id_reserva, 10);

  if (isNaN(numericId)) {
    return NextResponse.json({ message: 'Invalid ID format' }, { status: 400 });
  }

  try {
    const { rows } = await sql`
      SELECT * FROM obtener_info_host_huesped(${numericId});
    `;

    if (rows.length === 0) {
      return NextResponse.json({ message: 'No info found for this reservation' }, { status: 404 });
    }

    return NextResponse.json(rows[0], { status: 200 });
  } catch (error: any) {
    console.error(`API Error for reservation ${numericId}:`, error);
    return NextResponse.json(
      {
        message: 'Failed to fetch host and guest info',
        error: error.message,
      },
      { status: 500 }
    );
  }
}
