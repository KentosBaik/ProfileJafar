'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Profile } from '@/types';
import PageTransition from '@/components/PageTransition';

export default function ContactPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  
  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  // Status states
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const res = await fetch('/api/profile');
        if (res.ok) {
          const data = await res.json();
          setProfile(data.profile);
        }
      } catch (err) {
        console.error('Error fetching contact info:', err);
      }
    };
    fetchContactInfo();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setError('Nama, email, dan pesan wajib diisi.');
      return;
    }

    setSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        setError(data.error || 'Terjadi kesalahan saat mengirim pesan.');
      }
    } catch (err) {
      console.error('Submit contact error:', err);
      setError('Gagal terhubung ke server.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-4 mb-16"
      >
        <h1 className="text-4xl font-extrabold tracking-tight">Hubungi Saya</h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
          Punya pertanyaan, tawaran kerja sama, atau ingin menyapa? Silakan kirim pesan Anda di bawah ini.
        </p>
        <div className="h-1 w-20 bg-blue-600 dark:bg-blue-400 mx-auto rounded-full mt-2" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side: Contact Information Cards */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="glass-panel p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Informasi Kontak</h2>
            <p className="text-slate-555 text-sm leading-relaxed">
              Anda juga dapat menghubungi saya secara langsung melalui kontak di bawah ini. Saya akan merespon secepat mungkin.
            </p>

            <div className="space-y-6">
              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 rounded-xl border border-blue-100/55 dark:border-blue-900/30">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-400 uppercase tracking-wide">Lokasi</h3>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                    {profile?.location || 'Gandrungmangu, Cilacap'}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 rounded-xl border border-blue-100/55 dark:border-blue-900/30">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-400 uppercase tracking-wide">Email Resmi</h3>
                  <a
                    href={`mailto:${profile?.email || 'jafar@example.com'}`}
                    className="font-semibold text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mt-0.5 block"
                  >
                    {profile?.email || 'jafar@example.com'}
                  </a>
                </div>
              </div>

              {/* Phone */}
              {profile?.phone && (
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 rounded-xl border border-blue-100/55 dark:border-blue-900/30">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-400 uppercase tracking-wide">Telepon / WhatsApp</h3>
                    <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                      {profile.phone}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Right Side: Contact Form Panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <div className="glass-panel p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Kirim Pesan</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Alert Statuses */}
              {success && (
                <div className="flex items-center gap-3 p-4 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-950 rounded-xl text-sm font-medium">
                  <CheckCircle className="h-5 w-5 shrink-0" />
                  <span>Pesan Anda berhasil dikirim! Saya akan segera menghubungi Anda.</span>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-3 p-4 bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-455 border border-rose-200 dark:border-rose-950 rounded-xl text-sm font-medium">
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Name field */}
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-semibold text-slate-550 dark:text-slate-400">
                  Nama Lengkap <span className="text-rose-550">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Masukkan nama Anda"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/50 dark:border-slate-800 dark:bg-slate-950/30 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-all"
                />
              </div>

              {/* Email field */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-semibold text-slate-550 dark:text-slate-400">
                  Email <span className="text-rose-550">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="nama@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/50 dark:border-slate-800 dark:bg-slate-950/30 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-all"
                />
              </div>

              {/* Subject field */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-semibold text-slate-555 dark:text-slate-400">
                  Subjek
                </label>
                <input
                  type="text"
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subjek pesan Anda"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/50 dark:border-slate-800 dark:bg-slate-950/30 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-all"
                />
              </div>

              {/* Message field */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-slate-550 dark:text-slate-400">
                  Pesan <span className="text-rose-550">*</span>
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  placeholder="Tuliskan detail pesan Anda..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white/50 dark:border-slate-800 dark:bg-slate-950/30 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-blue-500/20 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <span>Mengirim...</span>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Kirim Pesan
                  </>
                )}
              </button>

            </form>
          </div>
        </motion.div>

      </div>
      </div>
    </PageTransition>
  );
}
