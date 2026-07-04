'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, User, Search, BookOpen, AlertCircle } from 'lucide-react';
import { Article } from '@/types';
import SkeletonGrid from '@/components/SkeletonGrid';
import PageTransition from '@/components/PageTransition';

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await fetch('/api/articles');
        if (res.ok) {
          const data = await res.json();
          setArticles(data.articles || []);
        }
      } catch (err) {
        console.error('Error fetching articles:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  // Filter articles based on search query
  const filteredArticles = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.content?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-4 mb-12"
      >
        <h1 className="text-4xl font-extrabold tracking-tight">Artikel & Tulisan</h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
          Membagikan catatan seputar teknologi, tutorial pemrograman, dan wawasan industri.
        </p>
        <div className="h-1 w-20 bg-blue-600 dark:bg-blue-400 mx-auto rounded-full mt-2" />
      </motion.div>

      {/* Search Bar Panel */}
      <div className="relative max-w-md mx-auto mb-16">
        <Search className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
        <input
          type="text"
          placeholder="Cari artikel..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white/50 dark:border-slate-800 dark:bg-slate-950/30 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition-all shadow-sm"
        />
      </div>

      {loading ? (
        <SkeletonGrid count={3} type="card" />
      ) : filteredArticles.length === 0 ? (
        /* Empty State */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 px-4 glass-panel border border-dashed border-slate-300 dark:border-slate-800 rounded-3xl max-w-md mx-auto"
        >
          <div className="p-4 bg-blue-50 dark:bg-blue-950/20 text-blue-500 rounded-full mb-4">
            <AlertCircle className="h-10 w-10" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Artikel Tidak Ditemukan</h3>
          <p className="text-sm text-slate-550 dark:text-slate-400 text-center leading-relaxed">
            {searchQuery
              ? 'Tidak ada artikel yang cocok dengan pencarian Anda. Silakan coba kata kunci lain.'
              : 'Belum ada artikel yang diposting oleh penulis.'}
          </p>
        </motion.div>
      ) : (
        /* Articles Feed Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group glass-panel rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/50 flex flex-col h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Cover Image */}
              <div className="relative h-48 w-full bg-slate-100 dark:bg-slate-900 overflow-hidden flex items-center justify-center">
                {article.image ? (
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-slate-400 dark:text-slate-650">
                    <BookOpen className="h-10 w-10" />
                    <span className="text-xs font-semibold uppercase tracking-wider">Artikel</span>
                  </div>
                )}
              </div>

              {/* Card Meta & Title */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  {/* Author & Date metadata */}
                  <div className="flex items-center gap-4 text-xs text-slate-505">
                    <div className="flex items-center gap-1">
                      <User className="h-3.5 w-3.5" />
                      <span>{article.author || 'Jafar Khotob'}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{formatDate(article.created_at)}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-extrabold text-xl text-slate-850 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                    {article.title}
                  </h3>

                  {/* Description Excerpt */}
                  <p className="text-sm text-slate-655 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {article.content
                      ? article.content.replace(/<[^>]*>/g, '').substring(0, 120) + '...'
                      : 'Baca selengkapnya artikel ini.'}
                  </p>
                </div>

                {/* Read Button */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <Link
                    href={`/articles/${article.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Baca Selengkapnya
                    <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      </div>
    </PageTransition>
  );
}
