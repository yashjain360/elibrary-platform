'use client';

import React, { useState } from 'react';
import { Bell, Calendar, ArrowRight, X } from 'lucide-react';
import { SchoolBulletin } from '@/types';
import MotionReveal from '@/components/ui/MotionReveal';

interface BulletinSectionProps {
  bulletins: SchoolBulletin[];
}

export default function BulletinSection({ bulletins }: BulletinSectionProps) {
  const [selectedBulletin, setSelectedBulletin] = useState<SchoolBulletin | null>(null);

  if (bulletins.length === 0) return null;

  const featured = bulletins[0];
  const others = bulletins.slice(1, 4);

  return (
    <section id="bulletin" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 scroll-mt-24">
      <MotionReveal direction="up" delay={0.1}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#C9A227] bg-[#C9A227]/15 px-3 py-1 rounded-full mb-2 border border-[#C9A227]/30">
              <Bell className="w-3.5 h-3.5" /> Institutional Bulletins
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-sans tracking-tight text-stone-900 dark:text-white">
              Library News & Announcements
            </h2>
          </div>
        </div>
      </MotionReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Featured Large Billboard */}
        <div className="lg:col-span-7">
          <MotionReveal direction="up" delay={0.2}>
            <div
              onClick={() => setSelectedBulletin(featured)}
              className="rounded-3xl bg-gradient-to-br from-[#1E1B4B] via-[#2E1065] to-[#0F0E0D] text-white p-8 relative overflow-hidden shadow-2xl border-2 border-[#C9A227]/35 cursor-pointer hover:border-[#C9A227]/70 hover:-translate-y-1 transition-all flex flex-col justify-end min-h-[340px] group"
            >
              {featured.image && (
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-35 group-hover:scale-105 transition-transform duration-700"
                  style={{ backgroundImage: `url(${featured.image})` }}
                />
              )}

              <div className="relative z-10 space-y-3">
                <span className="text-[11px] font-black uppercase tracking-wider bg-[#C9A227] text-stone-950 px-3 py-1 rounded-full inline-flex items-center gap-1.5 shadow">
                  <Calendar className="w-3 h-3" /> {featured.date}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold font-sans tracking-tight leading-snug group-hover:text-[#C9A227] transition-colors">
                  {featured.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 line-clamp-3 leading-relaxed">
                  {featured.body}
                </p>
                <span className="text-xs font-bold text-[#C9A227] inline-flex items-center gap-1 pt-2">
                  Read Full Announcement <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </MotionReveal>
        </div>

        {/* Smaller Bulletin List */}
        <div className="lg:col-span-5 space-y-3">
          {others.map((item, idx) => (
            <MotionReveal key={item.id} direction="up" delay={0.2 + idx * 0.1}>
              <div
                onClick={() => setSelectedBulletin(item)}
                className="p-4 rounded-2xl bg-white dark:bg-[#151412] border-l-4 border-l-[#C9A227] border border-stone-200/70 dark:border-stone-800 shadow-sm hover:shadow-md hover:border-[#C9A227]/40 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400 font-bold mb-1">
                  <span>{item.date}</span>
                  <span className="text-[#C9A227] font-extrabold">{item.publishedBy}</span>
                </div>
                <h4 className="font-extrabold text-sm text-stone-900 dark:text-white leading-snug mb-1 group-hover:text-[#C9A227] transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-2">
                  {item.body}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Modal Article Reader */}
      {selectedBulletin && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overscroll-contain"
        >
          <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-[#151412] text-stone-900 dark:text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-[#C9A227]/40">
            <button
              onClick={() => setSelectedBulletin(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 flex items-center justify-center text-stone-700 dark:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-xs font-bold uppercase tracking-wider text-[#C9A227] flex items-center gap-1.5 mb-2">
              <Calendar className="w-3.5 h-3.5" /> Published on {selectedBulletin.date} • {selectedBulletin.publishedBy}
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-sans tracking-tight text-stone-900 dark:text-white mb-4">
              {selectedBulletin.title}
            </h2>

            {selectedBulletin.image && (
              <img
                src={selectedBulletin.image}
                alt={selectedBulletin.title}
                className="w-full h-64 object-cover rounded-2xl mb-6 shadow-md border border-[#C9A227]/30"
              />
            )}

            <div className="prose dark:prose-invert text-xs sm:text-sm leading-relaxed space-y-4">
              <p className="whitespace-pre-line text-stone-700 dark:text-stone-300">{selectedBulletin.body}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
