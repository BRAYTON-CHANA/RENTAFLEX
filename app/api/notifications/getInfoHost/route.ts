import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id_alojamiento = searchParams.get('id_alojamiento');

  if (!id_alojamiento) {
    return NextResponse.json({ message: 'Missing id_alojamiento parameter' }, { status: 400 });
  }

  const numericId = parseInt(id_alojamiento, 10);

  if (isNaN(numericId)) {
    return NextResponse.json({ message: 'Invalid ID format' }, { status: 400 });
  }

  try {
    const { rows } = await sql`
      SELECT * FROM obtener_info_host(${numericId});
    `;

    if (rows.length === 0) {
      return NextResponse.json({ message: 'No info found for this accommodation' }, { status: 404 });
    }

    return NextResponse.json(rows[0], { status: 200 });
  } catch (error: any) {
    console.error(`API Error for accommodation ${numericId}:`, error);
    return NextResponse.json(
      {
        message: 'Failed to fetch host info',
        error: error.message,
      },
      { status: 500 }
    );
  }
}
