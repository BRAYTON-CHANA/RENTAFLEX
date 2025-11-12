
import { sql } from '@vercel/postgres';
import { NextRequest, NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';
import { AlojamientoUpload, ReglaDisponibilidadUpload, FechaBloqueadaUpload } from '@/lib/db-types';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Helper to stream file to Cloudinary
const streamToCloudinary = (image: File) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder: 'alojamientos' }, (error, result) => {
      if (error) reject(error);
      else resolve(result);
    });

    const reader = image.stream().getReader();

    async function readStream() {
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            stream.end();
            break;
          }
          if (value) {
            stream.write(value);
          }
        }
      } catch (error) {
        stream.end(); // Ensure stream is closed on error
        reject(error);
      }
    }

    readStream();
  });
};

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const images = formData.getAll('images') as File[];
    const principalImageIndex = parseInt(formData.get('principalImageIndex') as string, 10);
    const dataPayload = formData.get('data') as string;

    if (!dataPayload || !images || images.length === 0) {
      return NextResponse.json({ message: 'Missing form data or images' }, { status: 400 });
    }

    const { alojamiento, availabilityRules, blockedDates }: {
      alojamiento: AlojamientoUpload;
      availabilityRules: ReglaDisponibilidadUpload[];
      blockedDates: FechaBloqueadaUpload[];
    } = JSON.parse(dataPayload);

    await sql`BEGIN`;

    try {
      // 1. Insert Alojamiento and get the new ID
      const alojamientoResult = await sql`
        INSERT INTO "ALOJAMIENTOS" (
          id_host, titulo, descripcion, precio_por_noche, tipo_alojamiento, huespedes_maximo, 
          num_dormitorios, num_camas, num_baños, pais, ciudad, latitud, longitud, 
          estancia_minima_dias, estancia_maxima_dias, comision_plataforma_porcentaje, amenidades,
          estado, aprobado_por_empleado_id, fecha_aprobacion
        )
        VALUES (
          ${alojamiento.id_host}, ${alojamiento.titulo}, ${alojamiento.descripcion}, 
          ${alojamiento.precio_por_noche}, ${alojamiento.tipo_alojamiento}, ${alojamiento.huespedes_maximo},
          ${alojamiento.num_dormitorios}, ${alojamiento.num_camas}, ${alojamiento.num_baños}, 
          ${alojamiento.pais}, ${alojamiento.ciudad}, ${alojamiento.latitud}, ${alojamiento.longitud}, 
          ${alojamiento.estancia_minima_dias}, ${alojamiento.estancia_maxima_dias}, ${alojamiento.comision_plataforma_porcentaje},
          ${alojamiento.amenidades ? `{${alojamiento.amenidades.join(',')}}` : null},
          ${alojamiento.estado},
          ${alojamiento.aprobado_por_empleado_id},
          ${alojamiento.fecha_aprobacion}
        )
        RETURNING id_alojamiento;
      `;
      const id_alojamiento = alojamientoResult.rows[0].id_alojamiento;

      // 2. Insert Availability Rules
      if (availabilityRules && availabilityRules.length > 0) {
        for (const rule of availabilityRules) {
          await sql`
            INSERT INTO "REGLAS_DISPONIBILIDAD" (id_alojamiento, dia_semana, disponible, precio_especial)
            VALUES (${id_alojamiento}, ${rule.dia_semana}, ${rule.disponible}, ${rule.precio_especial});
          `;
        }
      }

      // 3. Insert Blocked Dates
      if (blockedDates && blockedDates.length > 0) {
        for (const date of blockedDates) {
          await sql`
            INSERT INTO "FECHAS_BLOQUEADAS" (id_alojamiento, fecha, motivo)
            VALUES (${id_alojamiento}, ${date.fecha}, ${date.motivo});
          `;
        }
      }

      // 4. Upload images and insert into DB
      const uploadPromises = images.map(image => streamToCloudinary(image));
      const uploadResults = await Promise.all(uploadPromises) as any[];

      for (let i = 0; i < uploadResults.length; i++) {
        const uploadResult = uploadResults[i];
        if (uploadResult) {
          await sql`
            INSERT INTO "IMAGENES" (id_alojamiento, url, public_id, es_principal)
            VALUES (${id_alojamiento}, ${uploadResult.secure_url}, ${uploadResult.public_id}, ${i === principalImageIndex});
          `;
        }
      }

      await sql`COMMIT`;

      return NextResponse.json({ 
        message: 'Accommodation created successfully', 
        id_alojamiento // Return the new ID
      }, { status: 201 });

    } catch (e) {
      await sql`ROLLBACK`;
      throw e; // Rethrow to be caught by the outer try-catch
    }

  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ 
      message: 'Failed to create accommodation', 
      error: error.message 
    }, { status: 500 });
  }
}
