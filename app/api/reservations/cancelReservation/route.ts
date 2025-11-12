import { NextRequest, NextResponse } from 'next/server';

import { sql } from '@vercel/postgres';

export async function POST(req: NextRequest) {
  const { reservationId } = await req.json();

  // Validate request body
  if (reservationId === undefined || reservationId === null) {
    return NextResponse.json({ message: 'El ID de la reserva es requerido.' }, { status: 400 });
  }
  
  const numericReservationId = parseInt(reservationId, 10);
  if (isNaN(numericReservationId)) {
      return NextResponse.json({ message: 'El ID de la reserva debe ser un número.' }, { status: 400 });
  }

  try {
    // Call the database function to handle the cancellation and refund logic.
    // This relies on the DB function (and/or RLS policies) to handle all business rules,
    // such as ownership, whether the reservation is active, and payment refund status.
    const { rows } = await sql`SELECT reembolsar_reserva(${numericReservationId}) as "success";`;
    const result = rows[0];

    if (result && result.success) {
      return NextResponse.json({ message: 'Reserva cancelada y reembolso procesado exitosamente.' }, { status: 200 });
    } else {
      // The function returned false, indicating a failure based on the logic within the function.
      return NextResponse.json({ message: 'No se pudo cancelar la reserva. Es posible que no exista, ya haya sido cancelada, o no se cumplan las condiciones para el reembolso.' }, { status: 400 });
    }

  } catch (error) {
    console.error('API cancelReservation Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Ocurrió un error desconocido';
    return NextResponse.json({ message: 'Error al procesar la cancelación de la reserva', error: errorMessage }, { status: 500 });
  }
}
