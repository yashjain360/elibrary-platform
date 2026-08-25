'use client';

import React, { useState } from 'react';
import { Award, BookOpen, X, Sparkles } from 'lucide-react';
import { AuthorOfMonth } from '@/types';
import MotionReveal from '@/components/ui/MotionReveal';

interface AuthorOfTheMonthSectionProps {
  authors: AuthorOfMonth[];
}

export default function AuthorOfTheMonthSection({ authors }: AuthorOfTheMonthSectionProps) {
  const [selectedAuthor, setSelectedAuthor] = useState<AuthorOfMonth | null>(null);

  return (
    <section id="authors" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 scroll-mt-24">
      <MotionReveal direction="up" delay={0.1}>
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#C9A227] bg-[#C9A227]/15 px-3 py-1 rounded-full mb-2 border border-[#C9A227]/30">
              <Award className="w-3.5 h-3.5" /> Editorial Spotlight
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-sans tracking-tight text-stone-900 dark:text-white">
              Authors of the Month
            </h2>
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400 max-w-sm font-medium">
            Curated literature spotlights mapped to cognitive development across Primary, Middle, and Senior grade cohorts.
          </p>
        </div>
      </MotionReveal>

      {/* 3 Author Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {authors.map((author, idx) => (
          <MotionReveal key={author.id} direction="up" delay={0.1 + idx * 0.1}>
            <article
              onClick={() => setSelectedAuthor(author)}
              className="p-6 rounded-3xl bg-white dark:bg-[#151412] border border-[#C9A227]/25 shadow-md hover:shadow-2xl hover:border-[#C9A227]/60 hover:-translate-y-1.5 transition-all cursor-pointer flex flex-col justify-between h-full group"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#1E1B4B] dark:bg-stone-900 text-[#C9A227] border border-[#C9A227]/30">
                    Classes {author.group}
                  </span>
                  <img
                    src={author.image}
                    alt={author.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-[#C9A227] shadow group-hover:scale-105 transition-transform"
                  />
                </div>

                <span className="text-[11px] font-bold text-[#C9A227] block uppercase tracking-wider">
                  Featured Master
                </span>
                <h3 className="font-extrabold text-xl text-stone-900 dark:text-white mt-0.5 mb-2 font-sans tracking-tight group-hover:text-[#C9A227] transition-colors">
                  {author.name}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-3 leading-relaxed">
                  {author.note}
                </p>
              </div>

              <div className="mt-4 pt-3.5 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between text-xs font-extrabold text-[#C9A227]">
                <span>Read Full Biography</span>
                <BookOpen className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          </MotionReveal>
        ))}
      </div>

      {/* Full Modal Reader for Author Details */}
      {selectedAuthor && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overscroll-contain"
        >
          <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-[#151412] text-stone-900 dark:text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-[#C9A227]/40">
            <button
              onClick={() => setSelectedAuthor(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 flex items-center justify-center text-stone-700 dark:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-6 text-center sm:text-left">
              <img
                src={selectedAuthor.image}
                alt={selectedAuthor.name}
                className="w-28 h-28 rounded-2xl object-cover border-4 border-[#C9A227] shadow-xl shrink-0"
              />
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider bg-[#C9A227]/20 text-[#C9A227] px-3 py-0.5 rounded-full inline-block mb-1.5 border border-[#C9A227]/30">
                  Classes {selectedAuthor.group} Cohort
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-sans tracking-tight text-stone-900 dark:text-white">
                  {selectedAuthor.name}
                </h2>
                <p className="text-xs text-[#C9A227] font-bold mt-1">
                  Recommended by Head Librarian Mr. Tryambk Upadhyay
                </p>
              </div>
            </div>

            <div className="prose dark:prose-invert text-xs sm:text-sm leading-relaxed space-y-4 mb-6">
              <p className="whitespace-pre-line text-stone-700 dark:text-stone-300">{selectedAuthor.note}</p>
            </div>

            {selectedAuthor.selectedWorks && selectedAuthor.selectedWorks.length > 0 && (
              <div className="bg-stone-50 dark:bg-stone-900/80 p-4 rounded-2xl border border-stone-200 dark:border-stone-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#C9A227] mb-2">
                  Celebrated Masterworks in Library Collection:
                </h4>
                <ul className="list-disc list-inside text-xs space-y-1 text-stone-700 dark:text-stone-300">
                  {selectedAuthor.selectedWorks.map((work) => (
                    <li key={work}>{work}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
