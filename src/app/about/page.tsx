'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Briefcase,
  Layers,
  Heart,
  Calendar,
  MapPin,
  Mail,
  Phone,
  Code,
  Atom,
  Database,
  Server,
  Smartphone,
  Palette,
  Cloud
} from 'lucide-react';
import { Profile, Skill, Education, Experience } from '@/types';
import SkeletonGrid from '@/components/SkeletonGrid';
import PageTransition from '@/components/PageTransition';

// Resolve custom Lucide icon strings dynamically
const getIconComponent = (iconName: string | null) => {
  if (!iconName) return Code;
  
  // 1. Dynamic lookup in Lucide exports
  const Icons = require('lucide-react');
  const IconComponent = Icons[iconName];
  if (IconComponent) return IconComponent;

  // 2. Keyword fallback map
  const lower = iconName.toLowerCase();
  if (lower.includes('react') || lower.includes('vue') || lower.includes('next') || lower.includes('web')) return Atom;
  if (lower.includes('database') || lower.includes('sql') || lower.includes('postgres') || lower.includes('mongo')) return Database;
  if (lower.includes('server') || lower.includes('node') || lower.includes('backend') || lower.includes('api')) return Server;
  if (lower.includes('mobile') || lower.includes('android') || lower.includes('ios') || lower.includes('flutter')) return Smartphone;
  if (lower.includes('design') || lower.includes('figma') || lower.includes('ux') || lower.includes('ui') || lower.includes('palette')) return Palette;
  if (lower.includes('cloud') || lower.includes('aws') || lower.includes('docker') || lower.includes('devops')) return Cloud;

  return Code;
};

// Hardcoded standard hobbies fallback
const HOBBIES = [
  { name: 'Coding & Open Source', icon: Code, desc: 'Mengeksplorasi teknologi baru dan membangun proyek sampingan.' },
  { name: 'UI/UX Design', icon: Palette, desc: 'Merancang antarmuka aplikasi yang intuitif, minimalis, dan estetis.' },
  { name: 'Video Games', icon: Smartphone, desc: 'Mengasah strategi dan menikmati waktu luang bersama teman.' },
];

export default function About() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const [profileRes, skillsRes, eduRes, expRes] = await Promise.all([
          fetch('/api/profile'),
          fetch('/api/skills'),
          fetch('/api/education'),
          fetch('/api/experience'),
        ]);

        if (profileRes.ok) {
          const data = await profileRes.json();
          setProfile(data.profile);
        }
        if (skillsRes.ok) {
          const data = await skillsRes.json();
          setSkills(data.skills || []);
        }
        if (eduRes.ok) {
          const data = await eduRes.json();
          setEducation(data.educations || []);
        }
        if (expRes.ok) {
          const data = await expRes.json();
          setExperience(data.experiences || []);
        }
      } catch (err) {
        console.error('Error fetching about page data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAboutData();
  }, []);

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return 'Sekarang';
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' });
  };

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Intro Entrance Animation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-4 mb-16"
      >
        <h1 className="text-4xl font-extrabold tracking-tight">Tentang Saya</h1>
        <p className="text-slate-550 dark:text-slate-400 text-lg max-w-2xl mx-auto">
          Mengenal lebih dekat latar belakang pendidikan, perjalanan karir, dan keahlian teknis saya.
        </p>
        <div className="h-1 w-20 bg-blue-600 dark:bg-blue-400 mx-auto rounded-full mt-2" />
      </motion.div>

      {loading ? (
        <div className="space-y-12">
          <div className="h-48 skeleton rounded-2xl" />
          <SkeletonGrid count={4} type="stats" />
        </div>
      ) : (
        <div className="space-y-20">
          
          {/* Section: Biodata & Profile Details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-4 flex justify-center">
              <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-2xl overflow-hidden glass-panel border border-slate-200 dark:border-slate-800 p-2">
                {profile?.photo ? (
                  <img
                    src={profile.photo}
                    alt={profile?.full_name || 'Jafar Khotob'}
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl">
                    <span className="text-6xl font-black">{profile?.full_name?.charAt(0) || 'J'}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-8 space-y-6">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                Biodata Diri
              </h2>
              <p className="text-slate-650 dark:text-slate-400 leading-relaxed text-base">
                {profile?.bio || 'Mahasiswa Teknik Informatika yang berfokus pada web development.'}
              </p>

              {/* Biodata grid items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200/50 dark:border-slate-800/50 text-sm">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="font-medium">{profile?.email || 'jafar@example.com'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-xs text-slate-400">Telepon</p>
                    <p className="font-medium">{profile?.phone || '-'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-xs text-slate-400">Lokasi</p>
                    <p className="font-medium">{profile?.location || 'Yogyakarta, Indonesia'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-xs text-slate-400">NIM</p>
                    <p className="font-medium">{profile?.nim || '24EO10015'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Skills Grid */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Layers className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              Keahlian Teknis
            </h2>
            {skills.length === 0 ? (
              <div className="glass-panel p-6 rounded-xl text-center text-slate-555 border border-dashed border-slate-300 dark:border-slate-800">
                Belum ada data keahlian.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {skills.map((skill, index) => {
                  const SkillIcon = getIconComponent(skill.icon);
                  return (
                    <motion.div
                      key={skill.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between hover:scale-[1.02] transition-transform shadow-sm"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-100/55 dark:border-blue-900/30">
                          <SkillIcon className="h-5 w-5" />
                        </div>
                        <span className="font-semibold text-base">{skill.skill_name}</span>
                      </div>
                      
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold text-slate-500">
                          <span>Kemampuan</span>
                          <span>{skill.level}%</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="h-2 w-full bg-slate-100 dark:bg-slate-850 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.1 }}
                            className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full"
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Section: Education & Experience Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Education Timeline */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <GraduationCap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                Pendidikan
              </h2>

              <div className="relative border-l-2 border-slate-200 dark:border-slate-800 pl-6 ml-3 space-y-8">
                {education.length === 0 ? (
                  <p className="text-slate-400 text-sm italic">Belum ada riwayat pendidikan.</p>
                ) : (
                  education.map((edu) => (
                    <motion.div
                      key={edu.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className="relative group"
                    >
                      {/* Timeline node */}
                      <span className="absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 ring-4 ring-white dark:ring-slate-950" />
                      
                      <div className="space-y-1">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 px-2 py-0.5 rounded">
                          <Calendar className="h-3 w-3" />
                          {edu.start_year} - {edu.end_year || 'Sekarang'}
                        </span>
                        <h3 className="font-bold text-lg text-slate-800 dark:text-white">
                          {edu.degree} {edu.major ? `di ${edu.major}` : ''}
                        </h3>
                        <p className="text-sm font-semibold text-slate-505">
                          {edu.school}
                        </p>
                        {edu.description && (
                          <p className="text-sm text-slate-650 dark:text-slate-400 pt-2 leading-relaxed">
                            {edu.description}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>

            {/* Experience Timeline */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Briefcase className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                Pengalaman Kerja
              </h2>

              <div className="relative border-l-2 border-slate-200 dark:border-slate-800 pl-6 ml-3 space-y-8">
                {experience.length === 0 ? (
                  <p className="text-slate-400 text-sm italic">Belum ada riwayat pengalaman.</p>
                ) : (
                  experience.map((exp) => (
                    <motion.div
                      key={exp.id}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className="relative group"
                    >
                      {/* Timeline node */}
                      <span className="absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-500 ring-4 ring-white dark:ring-slate-950" />
                      
                      <div className="space-y-1">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-500 bg-indigo-50 dark:bg-indigo-950/30 px-2 py-0.5 rounded">
                          <Calendar className="h-3 w-3" />
                          {formatDate(exp.start_date)} - {formatDate(exp.end_date)}
                        </span>
                        <h3 className="font-bold text-lg text-slate-800 dark:text-white">
                          {exp.position}
                        </h3>
                        <p className="text-sm font-semibold text-slate-505">
                          {exp.company}
                        </p>
                        {exp.description && (
                          <p className="text-sm text-slate-655 dark:text-slate-400 pt-2 leading-relaxed">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>

          </div>

          {/* Section: Hobi */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Heart className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              Minat & Hobi
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {HOBBIES.map((hobby, index) => {
                const HobbyIcon = hobby.icon;
                return (
                  <div
                    key={index}
                    className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm"
                  >
                    <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 w-fit mb-4">
                      <HobbyIcon className="h-5 w-5" />
                    </div>
                    <h3 className="font-bold text-base text-slate-800 dark:text-white mb-2">{hobby.name}</h3>
                    <p className="text-sm text-slate-505 leading-relaxed">{hobby.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}
      </div>
    </PageTransition>
  );
}
