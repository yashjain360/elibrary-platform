'use client';

import React, { useState } from 'react';
import { Award, UserCheck, BookOpen, X } from 'lucide-react';
import { AuthorOfMonth } from '@/types';

interface AuthorOfTheMonthSectionProps {
  authors: AuthorOfMonth[];
}

export default function AuthorOfTheMonthSection({ authors }: AuthorOfTheMonthSectionProps) {
  const [selectedAuthor, setSelectedAuthor] = useState<AuthorOfMonth | null>(null);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-purple-900 dark:text-amber-400 bg-purple-100 dark:bg-purple-950/60 px-3 py-1 rounded-full mb-2">
            <Award className="w-3.5 h-3.5" /> Editorial Spotlight
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-purple-950 dark:text-white">
            Authors of the Month
          </h2>
        </div>
        <p className="text-xs text-stone-500 dark:text-stone-400 max-w-sm">
          Curated literature spotlights mapped to cognitive development across Primary, Middle, and Senior grade cohorts.
        </p>
      </div>

      {/* 3 Author Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {authors.map((author) => (
          <article
            key={author.id}
            onClick={() => setSelectedAuthor(author)}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-purple-900/15 dark:border-amber-500/20 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-purple-900 text-white">
                  Classes {author.group}
                </span>
                <img
                  src={author.image}
                  alt={author.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400 shadow"
                />
              </div>

              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 block uppercase">
                Featured Literary Master
              </span>
              <h3 className="font-extrabold text-xl text-purple-950 dark:text-white mt-0.5 mb-2 font-serif">
                {author.name}
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-3 leading-relaxed">
                {author.note}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-purple-900/10 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-purple-700 dark:text-amber-400">
              <span>Read Full Biography</span>
              <BookOpen className="w-4 h-4" />
            </div>
          </article>
        ))}
      </div>

      {/* Full Modal Reader for Author Details */}
      {selectedAuthor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#F6F1E4] dark:bg-[#0D1526] text-stone-900 dark:text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-purple-900/20 dark:border-amber-500/30">
            <button
              onClick={() => setSelectedAuthor(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-purple-900/10 dark:bg-white/10 hover:bg-purple-900/20 flex items-center justify-center text-purple-900 dark:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-6 text-center sm:text-left">
              <img
                src={selectedAuthor.image}
                alt={selectedAuthor.name}
                className="w-28 h-28 rounded-2xl object-cover border-4 border-amber-400 shadow-lg shrink-0"
              />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider bg-purple-800 text-white px-3 py-0.5 rounded-full inline-block mb-1.5">
                  Author Spotlight • Classes {selectedAuthor.group}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-purple-950 dark:text-white">
                  {selectedAuthor.name}
                </h2>
                <p className="text-xs text-amber-700 dark:text-amber-400 font-bold mt-1">
                  Recommended by Head Librarian Mr. Tryambk Upadhyay
                </p>
              </div>
            </div>

            <div className="prose dark:prose-invert text-xs sm:text-sm leading-relaxed space-y-4 mb-6">
              <p className="whitespace-pre-line">{selectedAuthor.note}</p>
            </div>

            {selectedAuthor.selectedWorks && selectedAuthor.selectedWorks.length > 0 && (
              <div className="bg-white/70 dark:bg-white/5 p-4 rounded-2xl border border-purple-900/10">
                <h4 className="text-xs font-bold uppercase tracking-wider text-purple-900 dark:text-amber-400 mb-2">
                  Celebrated Masterworks in Library Collection:
                </h4>
                <ul className="list-disc list-inside text-xs space-y-1 text-stone-700 dark:text-purple-200">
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
