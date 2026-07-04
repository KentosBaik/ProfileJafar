'use client';

import React from 'react';
import { Mail } from 'lucide-react';
import { Github, Linkedin, Instagram } from '@/components/SocialIcons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 backdrop-blur-md py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Identity */}
          <div className="text-center md:text-left">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Jafar Khotob Al Fadil
            </p>
            <p className="text-xs text-slate-550 dark:text-slate-400">
              NIM: 24EO10015 &bull; Kelas IF4A
            </p>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-xs text-slate-400 dark:text-slate-500">
              &copy; {currentYear} Universitas. All Rights Reserved. Final Project UAS.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/KentosBaik"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-slate-200 text-slate-550 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 dark:border-slate-800 dark:text-slate-400 dark:hover:text-blue-400 dark:hover:bg-slate-900 transition-all"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-slate-200 text-slate-550 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 dark:border-slate-800 dark:text-slate-400 dark:hover:text-blue-400 dark:hover:bg-slate-900 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-slate-200 text-slate-555 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 dark:border-slate-800 dark:text-slate-400 dark:hover:text-blue-400 dark:hover:bg-slate-900 transition-all"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="mailto:jafar@example.com"
              className="p-2 rounded-full border border-slate-200 text-slate-550 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 dark:border-slate-800 dark:text-slate-400 dark:hover:text-blue-400 dark:hover:bg-slate-900 transition-all"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
