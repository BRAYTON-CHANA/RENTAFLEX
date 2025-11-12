import { NextResponse } from 'next/server';
import sql from '@/lib/db';

interface ImageData {
  id_alojamiento: number;
  url: string;
  es_principal: boolean;
}

export async function POST(req: Request) {
  const body: ImageData = await req.json();
  const { id_alojamiento, url, es_principal } = body;

  if (!id_alojamiento || !url) {
    return NextResponse.json({ error: 'Missing id_alojamiento or url' }, { status: 400 });
  }

  try {
    // The neon(sql) template literal syntax is used directly.
    const [result] = await sql`
      INSERT INTO "IMAGENES" (id_alojamiento, url, es_principal)
      VALUES (${id_alojamiento}, ${url}, ${es_principal})
      RETURNING id_imagen;
    `;
    
    return NextResponse.json({ 
      message: 'Image linked successfully', 
      id_imagen: result.id_imagen 
    }, { status: 201 });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    console.error('Failed to link image:', errorMessage);
    return NextResponse.json({ error: 'Failed to link image', details: errorMessage }, { status: 500 });
  }
}
