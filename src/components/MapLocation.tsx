'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, School, Compass } from 'lucide-react';

export default function MapLocation() {
  // Free-tier Google Maps embed centered on Gandrungmangu, Cilacap, Central Java
  const mapEmbedUrl = "https://maps.google.com/maps?q=Gandrungmangu,%20Cilacap&t=&z=13&ie=UTF8&iwloc=&output=embed";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full max-w-4xl mx-auto space-y-8"
    >
      {/* Intro Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-blue-200/50 bg-blue-50/50 dark:border-blue-950/40 dark:bg-blue-950/20 text-xs font-semibold text-blue-600 dark:text-blue-400">
          <MapPin className="h-3.5 w-3.5" />
          Lokasi Saya Saat Ini
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-850 dark:text-white">
          Peta Lokasi & Kediaman
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
          Saya bertempat tinggal di daerah Gandrungmangu, Kabupaten Cilacap, Jawa Tengah.
        </p>
      </div>

      {/* Responsive Map Container with Glassmorphism Border */}
      <div className="relative rounded-3xl overflow-hidden glass-panel border border-slate-200/50 dark:border-slate-800/50 p-2 sm:p-3 shadow-xl">
        <div className="relative w-full h-[350px] sm:h-[450px] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900">
          <iframe
            title="Peta Gandrungmangu Cilacap"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "contrast(1.05) saturate(1.05)" }}
            src={mapEmbedUrl}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* Location Meta Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
        
        {/* Card 1: Address */}
        <motion.div
          whileHover={{ y: -5 }}
          className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex items-start gap-4 shadow-sm"
        >
          <div className="p-3 bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 rounded-xl">
            <Navigation className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Alamat Lengkap</h4>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Kec. Gandrungmangu, Kab. Cilacap, Jawa Tengah, Indonesia.
            </p>
          </div>
        </motion.div>

        {/* Card 2: Campus */}
        <motion.div
          whileHover={{ y: -5 }}
          className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex items-start gap-4 shadow-sm"
        >
          <div className="p-3 bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400 rounded-xl">
            <School className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Pendidikan</h4>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Universitas Nahdlatul Ulama Al-Ghazali Cilacap (UNUGHA)
            </p>
          </div>
        </motion.div>

        {/* Card 3: Coordination */}
        <motion.div
          whileHover={{ y: -5 }}
          className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex items-start gap-4 shadow-sm"
        >
          <div className="p-3 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400 rounded-xl">
            <Compass className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Koordinat Regional</h4>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              7.5303° S, 108.9959° E (Gandrungmangu, Cilacap)
            </p>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
