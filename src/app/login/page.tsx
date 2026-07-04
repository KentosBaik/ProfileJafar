'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShieldAlert, KeyRound, Mail, ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import PageTransition from '@/components/PageTransition';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, login, loading: authLoading } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const redirectPath = searchParams.get('redirect') || '/admin';

  // If already logged in, redirect to admin
  useEffect(() => {
    if (!authLoading && user) {
      router.push(redirectPath);
    }
  }, [user, authLoading, router, redirectPath]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Email dan password wajib diisi.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        login(data.user);
        router.push(redirectPath);
      } else {
        setError(data.error || 'Login gagal. Email atau password salah.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Gagal menghubungi server.');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center">
        <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
        <p className="text-sm text-slate-500 mt-4">Memeriksa autentikasi...</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16 flex-1 w-full flex flex-col justify-center">
      
      {/* Return Home Link */}
      <div className="mb-6 self-start">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Beranda
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-panel p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl space-y-6"
      >
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 rounded-2xl border border-blue-100/50 dark:border-blue-900/30 mb-2">
            <KeyRound className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-black text-slate-850 dark:text-white">Login Administrator</h1>
          <p className="text-xs text-slate-450 dark:text-slate-400">
            Masuk ke panel CMS untuk mengelola portfolio, artikel, dan pesan.
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2.5 p-4 bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-455 border border-rose-200 dark:border-rose-950 rounded-xl text-sm font-medium">
            <ShieldAlert className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-xs font-bold text-slate-500 uppercase tracking-wide">
              Alamat Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-455" />
              <input
                type="email"
                id="email"
                required
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-slate-200 bg-white/50 dark:border-slate-800 dark:bg-slate-950/30 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label htmlFor="password" className="text-xs font-bold text-slate-505 uppercase tracking-wide">
              Kata Sandi
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-450" />
              <input
                type="password"
                id="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-slate-200 bg-white/50 dark:border-slate-800 dark:bg-slate-950/30 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl transition-all shadow-md hover:shadow-blue-500/20 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Masuk...</span>
              </>
            ) : (
              <span>Masuk Sekarang</span>
            )}
          </button>

        </form>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-900 text-center">
          <p className="text-[10px] text-slate-400">
            Hanya administrator terdaftar yang diizinkan mengakses panel ini.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 flex flex-col items-center justify-center">
        <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
        <p className="text-sm text-slate-500 mt-4">Memuat halaman login...</p>
      </div>
    }>
      <PageTransition>
        <LoginForm />
      </PageTransition>
    </Suspense>
  );
}
