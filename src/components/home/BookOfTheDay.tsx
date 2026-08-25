'use client';

import React from 'react';
import { BookMarked, Quote, Star, ArrowRight } from 'lucide-react';
import { Book } from '@/types';
import MotionReveal from '@/components/ui/MotionReveal';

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
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Book of the Day Card */}
        <MotionReveal direction="up" delay={0.1}>
          <div className="h-full bg-gradient-to-br from-[#1E1B4B] via-[#2E1065] to-[#0F0E0D] text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-[#C9A227]/40 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A227]/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="inline-flex items-center gap-1.5 bg-[#C9A227] text-stone-950 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full mb-4 shadow">
                <BookMarked className="w-3.5 h-3.5" /> Book of the Day
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-5">
                <img
                  src={featuredBook.coverImage}
                  alt={featuredBook.title}
                  className="w-28 h-40 sm:w-32 sm:h-48 rounded-2xl object-cover shadow-2xl border-2 border-[#C9A227] shrink-0"
                />
                <div className="space-y-2">
                  <h3 className="font-extrabold text-xl sm:text-2xl font-sans tracking-tight text-white leading-tight">
                    {featuredBook.title}
                  </h3>
                  <p className="text-xs font-bold text-[#C9A227]">By {featuredBook.author}</p>
                  <div className="flex items-center gap-1 text-[#C9A227] text-xs">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C9A227]" />
                    ))}
                    <span className="text-stone-300 ml-1.5 text-[11px] font-bold">5.0 (88 reviews)</span>
                  </div>
                  <p className="text-xs text-stone-300 line-clamp-3 leading-relaxed">
                    {featuredBook.desc}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-5 mt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-[#C9A227] font-semibold flex items-center gap-1">
                📍 {featuredBook.rackLocation}
              </span>
              <button
                onClick={() => onOpenReader(featuredBook)}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#C9A227] to-[#DDB83C] hover:from-[#DDB83C] hover:to-[#F0CF5C] text-stone-950 font-black text-xs uppercase tracking-wider shadow cursor-pointer transition-all hover:scale-102"
              >
                <span>Read Online Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </MotionReveal>

        {/* Right: Literary Quote Card */}
        <MotionReveal direction="up" delay={0.2}>
          <div className="h-full bg-gradient-to-br from-[#C9A227] via-[#DDB83C] to-[#B38E1B] text-stone-950 rounded-3xl p-8 shadow-2xl border border-[#F0CF5C]/50 relative flex flex-col justify-between">
            <Quote className="w-12 h-12 text-stone-950/20 mb-2" />
            <blockquote className="font-sans tracking-tight italic font-bold text-xl sm:text-2xl leading-relaxed text-stone-950 mb-4 font-sans font-bold">
              "A library is not a luxury but one of the necessities of life. It is the delivery room for the birthplace of ideas, a place where history comes alive."
            </blockquote>
            <div className="border-t border-stone-950/15 pt-3.5 flex items-center justify-between">
              <div>
                <p className="font-extrabold text-sm text-stone-950 uppercase tracking-wider">Norman Cousins</p>
                <p className="text-xs text-stone-900 font-medium">American Political Journalist & Author</p>
              </div>
              <span className="text-xs font-black bg-stone-950/15 px-3 py-1 rounded-full text-stone-950">
                Daily Inspiration
              </span>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
