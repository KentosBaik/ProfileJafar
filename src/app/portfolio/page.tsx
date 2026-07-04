'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, AlertCircle } from 'lucide-react';
import { Github } from '@/components/SocialIcons';
import { Portfolio } from '@/types';
import SkeletonGrid from '@/components/SkeletonGrid';
import MapLocation from '@/components/MapLocation';
import PageTransition from '@/components/PageTransition';

export default function PortfolioPage() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolios = async () => {
      try {
        const res = await fetch('/api/portfolio');
        if (res.ok) {
          const data = await res.json();
          setPortfolios(data.portfolios || []);
        }
      } catch (err) {
        console.error('Error loading portfolio:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolios();
  }, []);

  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
      {/* Intro Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-4 mb-16"
      >
        <h1 className="text-4xl font-extrabold tracking-tight">Portfolio</h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
          Daftar proyek dan karya programming yang telah saya buat dan kembangkan.
        </p>
        <div className="h-1 w-20 bg-blue-600 dark:bg-blue-400 mx-auto rounded-full mt-2" />
      </motion.div>

      {loading ? (
        <SkeletonGrid count={6} type="card" />
      ) : portfolios.length === 0 ? (
        <MapLocation />
      ) : (
        /* Grid of Portfolio Cards */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolios.map((project, index) => {
            // Split technologies by comma to render individual badges
            const techBadges = project.technology
              ? project.technology.split(',').map((t) => t.trim()).filter(Boolean)
              : [];

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group glass-panel rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/50 flex flex-col h-full shadow-sm hover:shadow-xl hover:border-blue-200/50 dark:hover:border-blue-950/40 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Project Image Panel */}
                <div className="relative h-48 w-full bg-slate-100 dark:bg-slate-900 overflow-hidden flex items-center justify-center">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-slate-455">
                      <Code2 className="h-10 w-10 text-slate-400" />
                      <span className="text-xs font-semibold text-slate-400">Project Demo</span>
                    </div>
                  )}
                  
                  {/* Subtle overlay layer */}
                  <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/10 transition-colors" />
                </div>

                {/* Project Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    {/* Technology Badges */}
                    {techBadges.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {techBadges.map((badge, bIdx) => (
                          <span
                            key={bIdx}
                            className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 border border-blue-100/55 dark:border-blue-900/30"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Title */}
                    <h3 className="font-extrabold text-xl text-slate-850 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-slate-650 dark:text-slate-450 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Actions (Github & Demo) */}
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                    {project.github_link ? (
                      <a
                        href={project.github_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold text-slate-655 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <Github className="h-4 w-4" />
                        Repository
                      </a>
                    ) : (
                      <span className="text-xs text-slate-350 dark:text-slate-650 cursor-not-allowed">
                        Private Repo
                      </span>
                    )}

                    {project.demo_link ? (
                      <a
                        href={project.demo_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-350 dark:text-slate-650 italic">
                        No Demo Link
                      </span>
                    )}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      )}
      </div>
    </PageTransition>
  );
}
