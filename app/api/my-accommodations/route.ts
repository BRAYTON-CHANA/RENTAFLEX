
import { NextRequest, NextResponse } from 'next/server';
import sql from '@/lib/db';
import jwt from 'jsonwebtoken';
import { DecodedToken } from '@/lib/db-types';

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
      SELECT *
      FROM "ALOJAMIENTOS"
      WHERE id_host = ${userId} AND estado <> 'archivado'
    `;

    return NextResponse.json(result, { status: 200 });

  } catch (error) {
    console.error('Failed to fetch accommodations:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ message: 'Failed to fetch accommodations', error: errorMessage }, { status: 500 });
  }
}
