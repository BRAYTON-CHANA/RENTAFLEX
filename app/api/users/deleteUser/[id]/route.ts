import { NextResponse } from 'next/server';
import { db } from '@vercel/postgres';
import { RequestStore } from 'next/dist/server/app-render/work-unit-async-storage.external';

// ✅ CAMBIO: params ahora es una Promise
export async function DELETE(
    request: Request,
    context: { params: Promise<{ id: string }> } 
) {
    // ✅ CAMBIO: Await params antes de usarlos
    const params = await context.params;
    const { id } = params;
    const id_usuario = parseInt(id, 10);

    if (isNaN(id_usuario)) {
        return NextResponse.json({ message: 'Invalid user ID' }, { status: 400 });
    }

    const client = await db.connect();

    try {
        await client.query('BEGIN');

        // First, delete from EMPLEADOS table to avoid foreign key constraint violations
        await client.query('DELETE FROM "EMPLEADOS" WHERE id_usuario = $1', [id_usuario]);

        // Then, delete the user from USUARIOS table
        const deleteUserResult = await client.query('DELETE FROM "USUARIOS" WHERE id_usuario = $1', [id_usuario]);

        if (deleteUserResult.rowCount === 0) {
            await client.query('ROLLBACK');
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        await client.query('COMMIT');
        
        return NextResponse.json({ message: 'Usuario eliminado correctamente' }, { status: 200 });

    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error al eliminar el usuario:', error);
        const errorMessage = error instanceof Error ? error.message : 'Ocurrió un error desconocido';
        return NextResponse.json({ message: 'Error al eliminar el usuario', error: errorMessage }, { status: 500 });
    } finally {
        client.release();
    }
}