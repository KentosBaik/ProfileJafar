'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Download, Mail, MapPin, Award } from 'lucide-react';
import { Github, Linkedin, Instagram } from '@/components/SocialIcons';
import { Profile } from '@/types';
import PageTransition from '@/components/PageTransition';

// Default static fallback data (based on database seed requirements)
const FALLBACK_PROFILE: Profile = {
  id: '',
  full_name: 'Jafar Khotob Al Fadil',
  nim: '24EO10015',
  title: 'Frontend & Backend Developer',
  bio: 'Mahasiswa semester 4 dari Program Studi Informatika di Universitas Nahdlatul Ulama Al-Ghazali Cilacap (UNUGHA), yang memiliki minat pada pengembangan website, React, Node.js, dan UI/UX Design.',
  photo: null,
  cv_url: null,
  email: 'jafar@example.com',
  phone: '+62 812-3456-7890',
  location: 'Gandrungmangu, Cilacap',
  github: 'https://github.com/KentosBaik',
  linkedin: 'https://linkedin.com',
  instagram: 'https://instagram.com',
  created_at: '',
  updated_at: '',
};

export default function Home() {
  const [profile, setProfile] = useState<Profile>(FALLBACK_PROFILE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('/api/profile');
        if (res.ok) {
          const data = await res.json();
          if (data.profile) {
            setProfile(data.profile);
          }
        }
      } catch (error) {
        console.error('Error loading profile data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Text and CTA details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-6 text-center lg:text-left order-2 lg:order-1"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-blue-200/50 bg-blue-50/50 dark:border-blue-950/40 dark:bg-blue-950/20 text-xs font-semibold text-blue-600 dark:text-blue-400">
            <Award className="h-3.5 w-3.5" />
            NIM: {loading ? '...' : profile.nim}
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Hai, Saya <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-300">
              {loading ? 'Jafar Khotob Al Fadil' : profile.full_name}
            </span>
          </h1>

          {/* Subheading/Title */}
          <h2 className="text-xl sm:text-2xl font-medium text-slate-600 dark:text-slate-350">
            {loading ? 'Fullstack Web Developer' : profile.title}
          </h2>

          {/* Bio Description */}
          <p className="text-slate-650 dark:text-slate-400 text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            {loading ? 'Loading bio...' : profile.bio}
          </p>

          {/* Location Badge */}
          {profile.location && (
            <div className="flex items-center justify-center lg:justify-start gap-2 text-sm text-slate-505">
              <MapPin className="h-4 w-4 text-blue-500" />
              <span>{profile.location}</span>
            </div>
          )}

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
              <Link
                href="/contact"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-md hover:shadow-blue-500/20"
              >
                <Mail className="h-5 w-5" />
                Hubungi Saya
              </Link>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
              <a
                href={profile.cv_url || '#'}
                onClick={(e) => {
                  if (!profile.cv_url) {
                    e.preventDefault();
                    alert('CV belum diunggah oleh Administrator.');
                  }
                }}
                download
                className="w-full flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-all"
              >
                <Download className="h-5 w-5" />
                Unduh CV
              </a>
            </motion.div>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center lg:justify-start gap-5 pt-6 border-t border-slate-200/50 dark:border-slate-800/50 max-w-sm mx-auto lg:mx-0">
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-blue-500 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
              >
                <Github className="h-6 w-6" />
              </a>
            )}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-blue-500 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
              >
                <Linkedin className="h-6 w-6" />
              </a>
            )}
            {profile.instagram && (
              <a
                href={profile.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-blue-500 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 0.8, delay: 0.2 },
            scale: { duration: 0.8, delay: 0.2 },
            y: { repeat: Infinity, duration: 5, ease: "easeInOut" }
          }}
          className="lg:col-span-5 flex justify-center order-1 lg:order-2"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
            {/* Glowing Ring Border */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 blur-xl opacity-30 animate-pulse" />
            
            {/* Inner Ring */}
            <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-60" />

            {/* Profile Avatar Card */}
            <div className="absolute inset-0 rounded-full overflow-hidden border-8 border-white dark:border-slate-950 bg-slate-100 dark:bg-slate-900 shadow-xl flex items-center justify-center">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={profile.full_name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 text-blue-600 dark:text-blue-400">
                  <span className="text-7xl sm:text-8xl font-black">
                    {profile.full_name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>

      </div>
      </div>
    </PageTransition>
  );
}
