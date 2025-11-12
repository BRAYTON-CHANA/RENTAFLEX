
import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function POST(req: NextRequest) {
  try {
    const { id_pago, estado } = await req.json();

    if (!id_pago || !estado) {
      return NextResponse.json({ message: 'ID de pago y estado son requeridos' }, { status: 400 });
    }

    const { rows } = await sql`
      UPDATE "PAGOS"
      SET estado = ${estado}
      WHERE id_pago = ${id_pago}
      RETURNING *;
    `;

    if (rows.length === 0) {
      return NextResponse.json({ message: 'Pago no encontrado' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Estado de pago actualizado exitosamente', payment: rows[0] });

  } catch (error) {
    console.error('Error al actualizar el estado de pago:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ message: 'Error al actualizar el estado de pago', error: errorMessage }, { status: 500 });
  }
}
