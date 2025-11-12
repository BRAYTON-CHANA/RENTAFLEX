'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/hooks/notifications/useNotification';

export default function SignUp() {
  const [nombre_usuario, setNombreUsuario] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [telefono, setTelefono] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const router = useRouter();
  const { sendEmail } = useNotification();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!nombre_usuario || !email || !password || !nombre) {
      setError('Por favor, rellena todos los campos obligatorios.');
      return;
    }

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nombre_usuario, email, password, nombre, apellido, telefono }),
      });

      if (res.status === 201) {
        const data = await res.json();
        login(data.token);

        try {
          await sendEmail({
            to: email,
            subject: 'Bienvenida',
            message: `¡Hola ${nombre} ${apellido}!  Bienvenido a **Rentaflex**, el lugar donde tus sueños de alojamiento se hacen realidad. 🌎✨ Explora, promociona o renta ese espacio ideal... ¡tu próxima experiencia comienza hoy! `,
          });
        } catch (emailError) {
          console.error('Failed to send welcome email:', emailError);
        }

        router.push('/');
      } else {
        const { message } = await res.json();
        setError(message || 'El registro ha fallado. Por favor, inténtalo de nuevo.');
      }
    } catch (err) {
      setError('Ha ocurrido un error inesperado. Por favor, inténtalo de nuevo.');
      console.error(err);
    }
  };

  return (
    <section className="bg-white h-screen">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-32 md:py-40">
          <div className="pb-12 text-center">
            <h1 className="text-3xl font-semibold text-black md:text-4xl">
              Crea una cuenta
            </h1>
          </div>
          <form className="mx-auto max-w-[400px]" onSubmit={handleSubmit}>
            <div className="space-y-5">
              <div>
                <label
                  className="mb-1 block text-sm font-medium text-black"
                  htmlFor="nombre_usuario"
                >
                  Nombre de usuario <span className="text-red-500">*</span>
                </label>
                <input
                  id="nombre_usuario"
                  type="text"
                  className="form-input w-full"
                  placeholder="Elige un nombre de usuario"
                  value={nombre_usuario}
                  onChange={(e) => setNombreUsuario(e.target.value)}
                  required
                />
              </div>
              <div>
                <label
                  className="mb-1 block text-sm font-medium text-black"
                  htmlFor="nombre"
                >
                  Nombre <span className="text-red-500">*</span>
                </label>
                <input
                  id="nombre"
                  type="text"
                  className="form-input w-full"
                  placeholder="Tu nombre"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />
              </div>
              <div>
                <label
                  className="mb-1 block text-sm font-medium text-black"
                  htmlFor="apellido"
                >
                  Apellido
                </label>
                <input
                  id="apellido"
                  type="text"
                  className="form-input w-full"
                  placeholder="Tu apellido"
                  value={apellido}
                  onChange={(e) => setApellido(e.target.value)}
                />
              </div>
              <div>
                <label
                  className="mb-1 block text-sm font-medium text-black"
                  htmlFor="email"
                >
                  Correo electrónico <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  className="form-input w-full"
                  placeholder="Tu dirección de correo electrónico"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <label
                  className="mb-1 block text-sm font-medium text-black"
                  htmlFor="telefono"
                >
                  Teléfono
                </label>
                <input
                  id="telefono"
                  type="tel"
                  className="form-input w-full"
                  placeholder="Tu número de teléfono (opcional)"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-black"
                  htmlFor="password"
                >
                  Contraseña <span className="text-red-500">*</span>
                </label>
                <input
                  id="password"
                  type="password"
                  className="form-input w-full"
                  placeholder="Crea una contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            {error && (
              <div className="mt-4 text-center text-red-500">
                {error}
              </div>
            )}
            <div className="mt-6 space-y-5">
              <button type="submit" className="btn w-full bg-coral-500 text-white hover:bg-coral-600">
                Registrarse
              </button>
            </div>
          </form>
          <div className="mt-6 text-center text-sm text-black">
            ¿Ya tienes una cuenta?{" "}
            <Link className="font-medium text-coral-500" href="/signin">
              Iniciar sesión
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
