'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { Calendar, User, ArrowLeft, AlertCircle } from 'lucide-react';
import { Article } from '@/types';
import PageTransition from '@/components/PageTransition';

export default function ArticleDetail({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticleDetail = async () => {
      try {
        const res = await fetch(`/api/articles?slug=${slug}`);
        const data = await res.json();
        
        if (res.ok) {
          setArticle(data.article);
        } else {
          setError(data.error || 'Artikel tidak ditemukan');
        }
      } catch (err) {
        console.error('Error fetching article detail:', err);
        setError('Gagal memuat artikel.');
      } finally {
        setLoading(false);
      }
    };

    fetchArticleDetail();
  }, [slug]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
      {/* Back Button */}
      <div className="mb-8">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Artikel
        </Link>
      </div>

      {loading ? (
        /* Loading skeleton */
        <div className="space-y-6 animate-pulse">
          <div className="h-8 w-3/4 bg-slate-200 dark:bg-slate-800 rounded" />
          <div className="flex gap-4">
            <div className="h-4 w-24 bg-slate-250 dark:bg-slate-800 rounded" />
            <div className="h-4 w-32 bg-slate-250 dark:bg-slate-800 rounded" />
          </div>
          <div className="h-64 w-full bg-slate-200 dark:bg-slate-800 rounded-2xl" />
          <div className="space-y-2">
            <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-4 w-4/5 bg-slate-200 dark:bg-slate-800 rounded" />
          </div>
        </div>
      ) : error || !article ? (
        /* Error / Not Found view */
        <div className="text-center py-16 glass-panel border border-rose-100 dark:border-rose-950/20 rounded-2xl p-8 max-w-md mx-auto">
          <AlertCircle className="h-12 w-12 text-rose-500 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Artikel Tidak Ditemukan</h3>
          <p className="text-sm text-slate-550 dark:text-slate-400 mb-6">{error}</p>
          <Link
            href="/articles"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg"
          >
            Lihat Semua Artikel
          </Link>
        </div>
      ) : (
        /* Reading Layout */
        <article className="space-y-8">
          <header className="space-y-4">
            {/* Title */}
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {article.title}
            </h1>

            {/* Meta */}
            <div className="flex items-center gap-4 text-sm text-slate-505 pt-2 border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
              <div className="flex items-center gap-1.5">
                <User className="h-4 w-4 text-blue-500" />
                <span>{article.author || 'Jafar Khotob'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-blue-500" />
                <span>{formatDate(article.created_at)}</span>
              </div>
            </div>
          </header>

          {/* Banner Image */}
          {article.image && (
            <div className="h-72 sm:h-96 w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200/30 dark:border-slate-800/20">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Content (rich text rendered safely) */}
          <div 
            className="prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-350 leading-relaxed text-base sm:text-lg whitespace-pre-wrap space-y-4"
            dangerouslySetInnerHTML={{ __html: article.content || '' }}
          />
        </article>
      )}
      </div>
    </PageTransition>
  );
}
