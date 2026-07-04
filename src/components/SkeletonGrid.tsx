'use client';

import React from 'react';

interface SkeletonGridProps {
  count?: number;
  type?: 'card' | 'list' | 'stats';
}

export default function SkeletonGrid({ count = 3, type = 'card' }: SkeletonGridProps) {
  const items = Array.from({ length: count });

  if (type === 'stats') {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((_, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
            <div className="h-4 w-1/2 skeleton rounded mb-4" />
            <div className="h-8 w-1/3 skeleton rounded mb-2" />
            <div className="h-3 w-3/4 skeleton rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div className="space-y-4">
        {items.map((_, i) => (
          <div key={i} className="glass-panel p-4 rounded-xl flex items-center justify-between border border-slate-200/50 dark:border-slate-800/50">
            <div className="space-y-2 w-2/3">
              <div className="h-5 w-1/3 skeleton rounded" />
              <div className="h-4 w-3/4 skeleton rounded" />
            </div>
            <div className="h-8 w-16 skeleton rounded-lg" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((_, i) => (
        <div key={i} className="glass-panel rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/50 flex flex-col h-full">
          {/* Image placeholder */}
          <div className="h-48 w-full skeleton" />
          
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              {/* Category/Tags */}
              <div className="h-4 w-1/4 skeleton rounded" />
              {/* Title */}
              <div className="h-6 w-3/4 skeleton rounded" />
              {/* Desc */}
              <div className="space-y-2">
                <div className="h-4 w-full skeleton rounded" />
                <div className="h-4 w-5/6 skeleton rounded" />
              </div>
            </div>

            {/* Links placeholder */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="h-8 w-20 skeleton rounded" />
              <div className="h-8 w-20 skeleton rounded" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
