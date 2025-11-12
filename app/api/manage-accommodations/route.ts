import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const { rows: alojamientos } = await sql`
      SELECT *
      FROM "ALOJAMIENTOS";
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