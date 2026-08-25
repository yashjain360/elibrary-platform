'use client';

import React, { useState } from 'react';
import { Bell, Calendar, ArrowRight, X, Newspaper } from 'lucide-react';
import { SchoolBulletin } from '@/types';

interface BulletinSectionProps {
  bulletins: SchoolBulletin[];
}

export default function BulletinSection({ bulletins }: BulletinSectionProps) {
  const [selectedBulletin, setSelectedBulletin] = useState<SchoolBulletin | null>(null);

  if (bulletins.length === 0) return null;

  const featured = bulletins[0];
  const others = bulletins.slice(1, 4);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-purple-900 dark:text-amber-400 bg-purple-100 dark:bg-purple-950/60 px-3 py-1 rounded-full mb-2">
            <Bell className="w-3.5 h-3.5" /> Institutional Bulletins
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-purple-950 dark:text-white">
            Library News & Announcements
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Featured Large Billboard */}
        <div
          onClick={() => setSelectedBulletin(featured)}
          className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-[#073B5C] to-[#0A6B8F] text-white p-8 relative overflow-hidden shadow-xl cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition-all flex flex-col justify-end min-h-[340px]"
        >
          {featured.image && (
            <div
              className="absolute inset-0 bg-cover bg-center opacity-30"
              style={{ backgroundImage: `url(${featured.image})` }}
            />
          )}

          <div className="relative z-10 space-y-3">
            <span className="text-[11px] font-black uppercase tracking-wider bg-amber-500 text-stone-950 px-3 py-1 rounded-full inline-flex items-center gap-1.5">
              <Calendar className="w-3 h-3" /> {featured.date}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold font-serif leading-snug">
              {featured.title}
            </h3>
            <p className="text-xs sm:text-sm text-cyan-100 line-clamp-3 leading-relaxed">
              {featured.body}
            </p>
            <span className="text-xs font-bold text-amber-300 inline-flex items-center gap-1 pt-2">
              Read Full Announcement <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Smaller Bulletin List */}
        <div className="lg:col-span-5 space-y-3">
          {others.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedBulletin(item)}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border-l-4 border-amber-500 border-t border-r border-b border-purple-900/10 dark:border-white/10 shadow-sm hover:shadow-md hover:bg-purple-50/50 dark:hover:bg-slate-800 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between text-[11px] text-stone-500 dark:text-purple-300 font-bold mb-1">
                <span>{item.date}</span>
                <span className="text-amber-600 dark:text-amber-400">{item.publishedBy}</span>
              </div>
              <h4 className="font-extrabold text-sm text-purple-950 dark:text-white leading-snug mb-1">
                {item.title}
              </h4>
              <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Article Reader */}
      {selectedBulletin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#F6F1E4] dark:bg-[#0D1526] text-stone-900 dark:text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-purple-900/20 dark:border-amber-500/30">
            <button
              onClick={() => setSelectedBulletin(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-purple-900/10 dark:bg-white/10 hover:bg-purple-900/20 flex items-center justify-center text-purple-900 dark:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 flex items-center gap-1.5 mb-2">
              <Calendar className="w-3.5 h-3.5" /> Published on {selectedBulletin.date} • {selectedBulletin.publishedBy}
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-purple-950 dark:text-white mb-4">
              {selectedBulletin.title}
            </h2>

            {selectedBulletin.image && (
              <img
                src={selectedBulletin.image}
                alt={selectedBulletin.title}
                className="w-full h-64 object-cover rounded-2xl mb-6 shadow-md"
              />
            )}

            <div className="prose dark:prose-invert text-xs sm:text-sm leading-relaxed space-y-4">
              <p className="whitespace-pre-line">{selectedBulletin.body}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
