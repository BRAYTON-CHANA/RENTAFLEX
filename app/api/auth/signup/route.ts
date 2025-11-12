
import { NextRequest, NextResponse } from 'next/server';
import sql from '@/lib/db';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export async function POST(request: NextRequest) {
  try {
    const { nombre_usuario, email, password, nombre, apellido, telefono } = await request.json();

    if (!nombre_usuario || !email || !password) {
      return NextResponse.json({ message: 'Username, email, and password are required' }, { status: 400 });
    }

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    const result = await sql`
      INSERT INTO "USUARIOS" (nombre_usuario, email, password_hash, nombre, apellido, telefono)
      VALUES (${nombre_usuario}, ${email}, ${passwordHash}, ${nombre}, ${apellido}, ${telefono || null})
      RETURNING id_usuario, nombre_usuario
    `;

    if (result.length === 0) {
        return NextResponse.json({ message: 'Failed to create user' }, { status: 500 });
    }

    const newUser = result[0];

    // Create the token with the full user object structure.
    const token = jwt.sign(
      { 
        id: newUser.id_usuario, 
        username: newUser.nombre_usuario, 
        role: 'user', 
        isEmployee: false 
      },
      process.env.JWT_SECRET || 'your_default_secret',
      { expiresIn: '1h' }
    );

    return NextResponse.json({ token }, { status: 201 });

  } catch (error) {
    console.error('Signup error:', error);

    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    if (errorMessage.includes('unique constraint')) {
        return NextResponse.json({ message: 'Username or email already exists' }, { status: 409 });
    }

    return NextResponse.json({ message: 'Signup failed', error: errorMessage }, { status: 500 });
  }
}
