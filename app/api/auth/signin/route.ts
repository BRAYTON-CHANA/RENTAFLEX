
import { NextRequest, NextResponse } from 'next/server';
import sql from '@/lib/db';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    const users = await sql`
      SELECT id_usuario, nombre_usuario, email, password_hash
      FROM "USUARIOS"
      WHERE email = ${email}
    `;

    if (users.length === 0) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    const user = users[0];
    
    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }

    // Check for employee status and get employee ID
    let role = 'user';
    let isEmployee = false;
    let id_employee = null;
    const employeeResult = await sql`
      SELECT id_empleado, rol FROM "EMPLEADOS" WHERE id_usuario = ${user.id_usuario}
    `;

    if (employeeResult.length > 0) {
      const employee = employeeResult[0];
      role = employee.rol;
      isEmployee = true;
      id_employee = employee.id_empleado;
    }

    // Create the token with the updated user details
    const token = jwt.sign(
      { 
        id: user.id_usuario, 
        username: user.nombre_usuario, 
        role, 
        isEmployee,
        id_employee // Add the employee ID to the token
      },
      process.env.JWT_SECRET || 'your_default_secret',
      { expiresIn: '1h' }
    );

    return NextResponse.json({ token }, { status: 200 });

  } catch (error) {
    console.error('Sign-in error:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ message: 'Sign-in failed', error: errorMessage }, { status: 500 });
  }
}
