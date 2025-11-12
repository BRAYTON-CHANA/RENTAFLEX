import { NextResponse } from 'next/server';
import { db } from '@vercel/postgres';
import { UserWithEmployeeData } from '@/lib/db-types';

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> } 
) {
  
    const { id } = await params;
    const id_usuario = parseInt(id, 10);

    const client = await db.connect();

    try {
        const body: UserWithEmployeeData = await request.json();
        const { nombre_usuario, email, nombre, apellido, rol, telefono } = body;
    
        // Validación básica de campos
        if (!nombre_usuario || !email || !nombre || !apellido || !rol) {
            return NextResponse.json({ message: 'Faltan campos obligatorios' }, { status: 400 });
        }
    
        // Iniciar transacción
        await client.query('BEGIN');

        try {
            // 1. Actualizar la tabla USUARIOS
            await client.query(`
                UPDATE "USUARIOS"
                SET
                    nombre_usuario = $1,
                    email = $2,
                    nombre = $3,
                    apellido = $4,
                    telefono = $5
                WHERE id_usuario = $6
            `, [nombre_usuario, email, nombre, apellido, telefono || null, id_usuario]);

            // 2. Manejar la tabla EMPLEADOS según el 'rol'
            const isEmployeeRole = rol !== 'Usuario';

            const existingEmployee = await client.query(
                'SELECT id_empleado FROM "EMPLEADOS" WHERE id_usuario = $1',
                [id_usuario]
            );

            if (isEmployeeRole) {
                if (existingEmployee.rows.length > 0) {
                    // Actualizar rol existente
                    await client.query(
                        'UPDATE "EMPLEADOS" SET rol = $1 WHERE id_usuario = $2',
                        [rol, id_usuario]
                    );
                } else {
                    // Insertar nuevo empleado
                    await client.query(
                        'INSERT INTO "EMPLEADOS" (id_usuario, rol, fecha_contratacion) VALUES ($1, $2, NOW())',
                        [id_usuario, rol]
                    );
                }
            } else {
                if (existingEmployee.rows.length > 0) {
                    // Eliminar de empleados
                    await client.query(
                        'DELETE FROM "EMPLEADOS" WHERE id_usuario = $1',
                        [id_usuario]
                    );
                }
            }

            // Commit de la transacción
            await client.query('COMMIT');
            
            return NextResponse.json({ message: 'Usuario actualizado correctamente' }, { status: 200 });

        } catch (error) {
            // Rollback en caso de error
            await client.query('ROLLBACK');
            throw error;
        }
    
    } catch (error) {
        console.error('Error al actualizar el usuario:', error);
        const errorMessage = error instanceof Error ? error.message : 'Ocurrió un error desconocido';
        return NextResponse.json({ message: 'Error al actualizar el usuario', error: errorMessage }, { status: 500 });
    } finally {
        // Liberar la conexión
        client.release();
    }
}