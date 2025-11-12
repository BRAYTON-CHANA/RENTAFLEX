import { sql } from '@vercel/postgres';
import { NextRequest, NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';
import { AlojamientoUpload, ReglaDisponibilidadUpload, FechaBloqueadaUpload } from '@/lib/db-types';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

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
        stream.end();
        reject(error);
      }
    }
    readStream();
  });
};

// Cambiar el tipo del contexto para que params sea una Promise
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  // Esperar a que los params se resuelvan
  const { id } = await params;
  const id_alojamiento = parseInt(id, 10);
  
  if (isNaN(id_alojamiento)) {
    return NextResponse.json({ message: 'Invalid accommodation ID' }, { status: 400 });
  }

  try {
    const formData = await req.formData();
    const images = formData.getAll('images') as File[];
    const principalImageIndex = parseInt(formData.get('principalImageIndex') as string, 10);
    const dataPayload = formData.get('data') as string;

    if (!dataPayload) {
      return NextResponse.json({ message: 'Missing form data' }, { status: 400 });
    }

    const { alojamiento, availabilityRules, blockedDates }: {
      alojamiento: AlojamientoUpload;
      availabilityRules: ReglaDisponibilidadUpload[];
      blockedDates: FechaBloqueadaUpload[];
    } = JSON.parse(dataPayload);

    await sql`BEGIN`;

    try {
      // 1. Update Alojamiento
      await sql`
        UPDATE "ALOJAMIENTOS" SET
          titulo = ${alojamiento.titulo},
          descripcion = ${alojamiento.descripcion},
          precio_por_noche = ${alojamiento.precio_por_noche},
          tipo_alojamiento = ${alojamiento.tipo_alojamiento},
          huespedes_maximo = ${alojamiento.huespedes_maximo},
          num_dormitorios = ${alojamiento.num_dormitorios},
          num_camas = ${alojamiento.num_camas},
          num_baños = ${alojamiento.num_baños},
          pais = ${alojamiento.pais},
          ciudad = ${alojamiento.ciudad},
          latitud = ${alojamiento.latitud},
          longitud = ${alojamiento.longitud},
          estancia_minima_dias = ${alojamiento.estancia_minima_dias},
          estancia_maxima_dias = ${alojamiento.estancia_maxima_dias},
          comision_plataforma_porcentaje = ${alojamiento.comision_plataforma_porcentaje},
          amenidades = ${alojamiento.amenidades ? `{${alojamiento.amenidades.join(',')}}` : null},
          estado = ${alojamiento.estado},
          aprobado_por_empleado_id = ${alojamiento.aprobado_por_empleado_id},
          fecha_aprobacion = ${alojamiento.fecha_aprobacion}
        WHERE id_alojamiento = ${id_alojamiento};
      `;

      // 2. Clear existing related data
      await sql`DELETE FROM "IMAGENES" WHERE id_alojamiento = ${id_alojamiento};`;
      await sql`DELETE FROM "REGLAS_DISPONIBILIDAD" WHERE id_alojamiento = ${id_alojamiento};`;
      await sql`DELETE FROM "FECHAS_BLOQUEADAS" WHERE id_alojamiento = ${id_alojamiento};`;

      // 3. Insert new Availability Rules
      if (availabilityRules && availabilityRules.length > 0) {
        for (const rule of availabilityRules) {
          await sql`
            INSERT INTO "REGLAS_DISPONIBILIDAD" (id_alojamiento, dia_semana, disponible, precio_especial)
            VALUES (${id_alojamiento}, ${rule.dia_semana}, ${rule.disponible}, ${rule.precio_especial});
          `;
        }
      }

      // 4. Insert new Blocked Dates
      if (blockedDates && blockedDates.length > 0) {
        for (const date of blockedDates) {
          await sql`
            INSERT INTO "FECHAS_BLOQUEADAS" (id_alojamiento, fecha, motivo)
            VALUES (${id_alojamiento}, ${date.fecha}, ${date.motivo});
          `;
        }
      }

      // 5. Upload new images and insert into DB
      if (images && images.length > 0) {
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
      }

      await sql`COMMIT`;

      return NextResponse.json({ 
        message: 'Accommodation updated successfully', 
        id_alojamiento 
      }, { status: 200 });

    } catch (e) {
      await sql`ROLLBACK`;
      throw e;
    }

  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ 
      message: 'Failed to update accommodation', 
      error: error.message 
    }, { status: 500 });
  }
}