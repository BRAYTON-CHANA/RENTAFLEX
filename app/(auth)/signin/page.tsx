
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext'; // Import the useAuth hook

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth(); // Get the login function
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Por favor, introduce tu correo electrónico y contraseña.');
      return;
    }

    try {
      const res = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const data = await res.json();
        login(data.token); // Use the login function from the context
        router.push('/'); // Redirect to home
      } else {
        const errorData = await res.json();
        setError(errorData.message || 'El inicio de sesión ha fallado. Por favor, comprueba tus credenciales.');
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
              Bienvenido de nuevo
            </h1>
          </div>

          <form className="mx-auto max-w-[400px]" onSubmit={handleSubmit}>
            <div className="space-y-5">
              <div>
                <label className="mb-1 block text-sm font-medium text-black" htmlFor="email">Correo electrónico</label>
                <input id="email" type="email" className="form-input w-full" placeholder="Tu correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-black" htmlFor="password">Contraseña</label>
                <input id="password" type="password" className="form-input w-full" placeholder="Tu contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
            </div>

            {error && (
                <div className="mt-4 text-center font-medium text-red-500">
                    {error}
                </div>
            )}

            <div className="mt-6">
              <button type="submit" className="btn w-full bg-coral-500 text-white hover:bg-coral-600">Iniciar sesión</button>
            </div>
          </form>

          <div className="mt-6 text-center text-sm text-black">
            ¿No tienes una cuenta?{" "}
            <Link className="font-medium text-coral-500" href="/signup">
              Registrarse
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
