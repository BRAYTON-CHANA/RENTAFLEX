import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const accommodationId = searchParams.get('accommodationId');
  const reservationId = searchParams.get('reservationId');

  try {
    let query;
    
    // Construir la consulta según los parámetros proporcionados
    if (accommodationId && reservationId) {
      query = sql`
        SELECT * FROM ganancias 
        WHERE id_alojamiento = ${accommodationId} 
        AND id_reserva = ${reservationId}
      `;
    } else if (accommodationId) {
      query = sql`
        SELECT * FROM ganancias 
        WHERE id_alojamiento = ${accommodationId}
      `;
    } else if (reservationId) {
      query = sql`
        SELECT * FROM ganancias 
        WHERE id_reserva = ${reservationId}
      `;
    } else {
      query = sql`SELECT * FROM ganancias`;
    }
   
    const earnings = await query;
    
    return NextResponse.json(earnings.rows, { status: 200 });
  } catch (error) {
    console.error('Error fetching earnings:', error);
    return NextResponse.json({ error: 'Error fetching earnings' }, { status: 500 });
  }
}