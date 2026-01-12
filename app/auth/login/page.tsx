/**
 * Page : Login
 * Utilise la feature auth
 */

'use client';

import { useRouter } from 'next/navigation';
import { useAuth, LoginForm } from '@/features/auth';

export default function LoginPage() {
  const router = useRouter();
  const { login, loading, error } = useAuth();

  const handleLogin = async (credentials: { email: string; password: string }) => {
    try {
      await login(credentials);
      router.push('/');
    } catch (err) {
      // Error géré par useAuth
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Connexion</h1>
        <LoginForm onLogin={handleLogin} loading={loading} error={error} />
        <p className="mt-4 text-sm text-gray-600 text-center">
          Test: admin@example.com / password
        </p>
      </div>
    </main>
  );
}
