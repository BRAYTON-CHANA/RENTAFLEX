import { NextRequest, NextResponse } from 'next/server';
import sql from '@/lib/db';
import jwt from 'jsonwebtoken';
import { DecodedToken, UserProfile } from '@/lib/db-types';

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Authorization header is missing or invalid' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];

    let decoded: DecodedToken;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_default_secret') as DecodedToken;
    } catch (error) {
      return NextResponse.json({ message: 'Invalid or expired token' }, { status: 401 });
    }

    const userId = decoded.id;

    if (!userId) {
      return NextResponse.json({ message: 'User ID not found in token' }, { status: 400 });
    }

    const result = await sql`
      SELECT 
        id_usuario, 
        nombre_usuario, 
        email, 
        nombre, 
        apellido, 
        fecha_creacion,
        telefono
      FROM "USUARIOS"
      WHERE id_usuario = ${userId}
    `;

    if (result.length === 0) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    const userProfile = result[0];

    return NextResponse.json(userProfile, { status: 200 });

  } catch (error) {
    console.error('Failed to fetch profile:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ message: 'Failed to fetch profile', error: errorMessage }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Authorization header is missing or invalid' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];

    let decoded: DecodedToken;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_default_secret') as DecodedToken;
    } catch (error) {
      return NextResponse.json({ message: 'Invalid or expired token' }, { status: 401 });
    }

    const userId = decoded.id;

    if (!userId) {
      return NextResponse.json({ message: 'User ID not found in token' }, { status: 400 });
    }

    const { nombre_usuario, nombre, apellido, telefono }: UserProfile = await request.json();

    const result = await sql`
      UPDATE "USUARIOS"
      SET 
        nombre_usuario = ${nombre_usuario},
        nombre = ${nombre},
        apellido = ${apellido},
        telefono = ${telefono}
      WHERE id_usuario = ${userId}
      RETURNING id_usuario, nombre_usuario, email, nombre, apellido, fecha_creacion, telefono
    `;

    if (result.length === 0) {
      return NextResponse.json({ message: 'User not found or not updated' }, { status: 404 });
    }

    const updatedProfile = result[0];

    return NextResponse.json(updatedProfile, { status: 200 });

  } catch (error) {
    console.error('Failed to update profile:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ message: 'Failed to update profile', error: errorMessage }, { status: 500 });
  }
}
