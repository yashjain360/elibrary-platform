'use client';

import React from 'react';
import { BookMarked, Quote, Star, ArrowRight } from 'lucide-react';
import { Book } from '@/types';

interface BookOfTheDayProps {
  onOpenReader: (book: Book) => void;
}

export default function BookOfTheDay({ onOpenReader }: BookOfTheDayProps) {
  const featuredBook: Book = {
    id: 'botd-1',
    title: 'Wings of Fire: An Autobiography',
    author: 'Dr. A.P.J. Abdul Kalam & Arun Tiwari',
    category: 'history',
    tag: 'Book of the Day',
    desc: 'An extraordinary narrative of childhood in Rameswaram to leading India\'s aerospace renaissance. Essential reading for every student aspiring to achieve greatness through perseverance and scientific spirit.',
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&auto=format&fit=crop&q=80',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    isDigital: true,
    isPhysical: true,
    rackLocation: 'Rack 3, Shelf A (Biographies)',
    totalCopies: 6,
    availableCopies: 4,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Book of the Day Card */}
        <div className="bg-gradient-to-br from-purple-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-purple-800/40 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="inline-flex items-center gap-1.5 bg-amber-500 text-stone-950 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full mb-4">
              <BookMarked className="w-3.5 h-3.5" /> Book of the Day
            </div>

            <div className="flex flex-col sm:flex-row items-start gap-5">
              <img
                src={featuredBook.coverImage}
                alt={featuredBook.title}
                className="w-28 h-40 sm:w-32 sm:h-48 rounded-xl object-cover shadow-2xl border-2 border-amber-400 shrink-0"
              />
              <div className="space-y-2">
                <h3 className="font-extrabold text-xl sm:text-2xl font-serif text-white leading-tight">
                  {featuredBook.title}
                </h3>
                <p className="text-xs font-bold text-amber-400">By {featuredBook.author}</p>
                <div className="flex items-center gap-1 text-amber-400 text-xs">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                  <span className="text-purple-200 ml-1.5 text-[11px] font-bold">5.0 (88 reviews)</span>
                </div>
                <p className="text-xs text-purple-200 line-clamp-3 leading-relaxed">
                  {featuredBook.desc}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-5 mt-4 border-t border-purple-800/60 flex items-center justify-between">
            <span className="text-xs text-amber-300 font-semibold flex items-center gap-1">
              📍 Available at {featuredBook.rackLocation}
            </span>
            <button
              onClick={() => onOpenReader(featuredBook)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs shadow cursor-pointer transition-all"
            >
              <span>Read Online Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Literary Quote Card */}
        <div className="bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-stone-950 rounded-3xl p-8 shadow-xl border border-amber-300/40 relative flex flex-col justify-center">
          <Quote className="w-12 h-12 text-stone-950/20 mb-4" />
          <blockquote className="font-serif italic font-bold text-xl sm:text-2xl leading-relaxed text-stone-900 mb-4 font-['Caveat',cursive]">
            "A library is not a luxury but one of the necessities of life. It is the delivery room for the birthplace of ideas, a place where history comes alive."
          </blockquote>
          <div className="border-t border-stone-950/15 pt-3 flex items-center justify-between">
            <div>
              <p className="font-extrabold text-sm text-stone-950 uppercase tracking-wider">Norman Cousins</p>
              <p className="text-xs text-stone-800 font-medium">American Political Journalist & Author</p>
            </div>
            <span className="text-xs font-bold bg-stone-950/10 px-3 py-1 rounded-full">
              Daily Literary Inspiration
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
