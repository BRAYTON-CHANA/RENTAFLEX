// --- ENUM TYPES ---

export type EstadoAlojamiento = 'pendiente' | 'aprobado' | 'rechazado' | 'archivado';
export type EstadoReserva = 'confirmada' | 'cancelada' | 'completada';
export type EstadoPago = 'pendiente' | 'exitoso' | 'fallido' | 'reembolsado';

// --- TABLE INTERFACES (READ - with IDs) ---

export interface Usuario {
  id_usuario: number;
  nombre_usuario: string;
  email: string;
  password_hash: string;
  nombre: string | null;
  apellido: string | null;
  fecha_creacion: string; // timestamp
  telefono : string;
}

export interface Empleado {
  id_empleado: number;
  id_usuario: number;
  rol: string;
  fecha_contratacion: string; // date
}

export interface Alojamiento {
  id_alojamiento: number;
  id_host: number;
  titulo: string;
  descripcion: string | null;
  precio_por_noche: number; // decimal
  ciudad: string;
  pais: string;
  estado: EstadoAlojamiento;
  aprobado_por_empleado_id: number | null;
  fecha_aprobacion: string | null; // timestamp
  fecha_creacion: string; // timestamp
  tipo_alojamiento: string;
  amenidades: string[] | null;
  huespedes_maximo: number;
  num_dormitorios: number;
  num_camas: number;
  num_baños: number; // decimal
  latitud: number | null; // decimal
  longitud: number | null; // decimal
  estancia_minima_dias: number;
  estancia_maxima_dias: number;
  comision_plataforma_porcentaje: number; // decimal
  contador_vistas: number;
  calificacion_media: number; //decimal
}

export interface Imagen {
  id_imagen: number;
  id_alojamiento: number;
  url: string;
  es_principal: boolean;
  public_id : string;
}

export interface Reserva {
  id_reserva: number;
  id_alojamiento: number;
  id_huesped: number;
  fecha_entrada: string; // date
  fecha_salida: string; // date
  precio_total: number; // decimal
  estado: EstadoReserva;
  fecha_reserva: string; // timestamp
}

export interface Pago {
  id_pago: number;
  id_reserva: number;
  monto_total: number; // decimal
  comision_plataforma: number; // decimal
  monto_host: number; // decimal
  fecha_pago: string; // timestamp
  metodo_pago: string | null;
  estado: EstadoPago;
  referencia_transaccion: string | null;
  comision_plataforma_aplicada_porcentaje: number; // decimal
}

export interface Reseña {
  id_reseña: number;
  id_alojamiento: number;
  id_huesped: number;
  calificacion: number;
  comentario: string | null;
  fecha_creacion: string; // timestamp
}

export interface ReglaDisponibilidad {
  id_regla: number;
  id_alojamiento: number;
  dia_semana: number;
  disponible: boolean;
  precio_especial: number | null; // decimal
}

export interface FechaBloqueada {
  id_bloqueo: number;
  id_alojamiento: number;
  fecha: string; // date
  motivo: string | null;
}

export interface HistorialAlojamientoEstado {
  id_historial: number;
  id_alojamiento: number;
  estado_anterior: EstadoAlojamiento | null;
  estado_nuevo: EstadoAlojamiento;
  id_empleado: number;
  fecha_cambio: string; // timestamp
}

// --- VIEW INTERFACES ---
export interface Earning {
  id_alojamiento: number;
  id_reserva: number;
  id_pago: number;
  ganancias_netas_host: string;
  ganancias_brutas_host: string;
  ganancias_netas_plataforma: string;
  ganancias_brutas_plataforma: string;
  noches_reservadas: number;
  fecha_entrada: string;
  fecha_salida: string;
  estado_reserva: string;
  fecha_pago: string;
  monto_total: string;
  comision_plataforma_aplicada_porcentaje: string;
  titulo_alojamiento: string;
  id_host: number;
  estado_pago: EstadoPago;
  metodo_pago: string;
  
  // Información del HUÉSPED (quien paga)
  id_huesped: number;
  nombre_huesped: string;
  apellido_huesped: string;
  email_huesped: string;
  telefono_huesped: string;
  nombre_usuario_huesped: string;
  
  // Información del HOST (dueño del alojamiento)
  id_host_usuario: number;
  nombre_host: string;
  apellido_host: string;
  email_host: string;
  telefono_host: string;
  nombre_usuario_host: string;
  
  // Información adicional del alojamiento
  ciudad: string;
  pais: string;
  tipo_alojamiento: string;
}


// --- UPLOAD TYPES (WRITE - without IDs for auto-increment) ---

export type UsuarioUpload = Omit<Usuario, 'id_usuario'>;
export type EmpleadoUpload = Omit<Empleado, 'id_empleado'>;
export type AlojamientoUpload = Omit<Alojamiento, 'id_alojamiento'>;
export type ImagenUpload = Omit<Imagen, 'id_imagen'>;
export type ReservaUpload = Omit<Reserva, 'id_reserva'>;
export type PagoUpload = Omit<Pago, 'id_pago'>;
export type ReseñaUpload = Omit<Reseña, 'id_reseña'>;
export type ReglaDisponibilidadUpload = Omit<ReglaDisponibilidad, 'id_regla'>;
export type FechaBloqueadaUpload = Omit<FechaBloqueada, 'id_bloqueo'>;
export type HistorialAlojamientoEstadoUpload = Omit<HistorialAlojamientoEstado, 'id_historial'>;

// --- API/HOOK-SPECIFIC TYPES ---

export interface UserWithEmployeeData {
  id_usuario: number;
  nombre_usuario: string;
  email: string;
  nombre: string | null;
  apellido: string | null;
  fecha_creacion: string;
  telefono : string | null;
  id_empleado: number | null;
  rol: string;
  fecha_contratacion: string | null;
}


// --- JWT & Auth Types ---

export interface DecodedToken {
  id: number;
  username: string;
  role: string;
  isEmployee: boolean;
  id_employee: number | null;
  iat: number; // Issued at
  exp: number; // Expires at
}

// User profile type sent to the client (omits sensitive data)
export type UserProfile = Omit<Usuario, 'password_hash'>;
