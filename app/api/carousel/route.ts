import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const { rows: alojamientos } = await sql`
      SELECT 
        a.*, 
        (SELECT url FROM "IMAGENES" WHERE id_alojamiento = a.id_alojamiento AND es_principal = true LIMIT 1) as imagen_principal,
        (SELECT public_id FROM "IMAGENES" WHERE id_alojamiento = a.id_alojamiento AND es_principal = true LIMIT 1) as public_id_principal
      FROM "ALOJAMIENTOS" a
      WHERE a.estado = 'aprobado';
    `;

    return NextResponse.json(alojamientos, { status: 200 });

  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ 
      message: 'Failed to fetch accommodations', 
      error: error.message 
    }, { status: 500 });
  }
}
