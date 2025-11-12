import { NextResponse } from 'next/server';
import sql from '@/lib/db';

export async function GET() {
  try {
    const users = await sql`
      SELECT
        u.id_usuario,
        u.nombre_usuario,
        u.email,
        u.nombre,
        u.apellido,
        u.fecha_creacion,
        u.telefono,
        e.id_empleado,
        e.rol,
        e.fecha_contratacion
      FROM "USUARIOS" u
      LEFT JOIN "EMPLEADOS" e ON u.id_usuario = e.id_usuario
      WHERE e.rol IS NULL OR e.rol <> 'Administrador'
    `;

    const processedUsers = users.map(user => ({
      id_usuario: user.id_usuario,
      nombre_usuario: user.nombre_usuario,
      email: user.email,
      nombre: user.nombre,
      apellido: user.apellido,
      fecha_creacion: user.fecha_creacion,
      telefono: user.telefono,
      id_empleado: user.id_empleado,
      rol: user.rol || 'Usuario',
      fecha_contratacion: user.fecha_contratacion
    }));

    return NextResponse.json(processedUsers);

  } catch (error) {
    console.error('Error al obtener los usuarios:', error);
    const errorMessage = error instanceof Error ? error.message : 'Ocurrió un error desconocido';
    return NextResponse.json({ message: 'Error al obtener los usuarios', error: errorMessage }, { status: 500 });
  }
}
