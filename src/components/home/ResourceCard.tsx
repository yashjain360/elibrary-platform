'use client';

import React from 'react';
import {
  ExternalLink,
  BookOpen,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Share2,
  Sparkles,
} from 'lucide-react';
import { Book } from '@/types';

interface ResourceCardProps {
  book: Book;
  onOpenReader: (book: Book) => void;
}

export default function ResourceCard({ book, onOpenReader }: ResourceCardProps) {
  const isAvailable = book.availableCopies > 0;

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: book.title,
        text: `Explore "${book.title}" on Sunbeam Sarnath E-Library!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Resource link copied to clipboard!');
    }
  };

  return (
    <article className="res-card flex flex-col justify-between group">
      {/* Category Tab Badge on top-right */}
      <span className="tab-badge">
        {book.tag}
      </span>

      <div>
        {/* Top Header: Physical vs Digital indicator */}
        <div className="flex items-center justify-between gap-2 mb-3 mt-1 pl-4">
          <span className="text-[11px] font-bold text-[#C9A227] uppercase tracking-wider">
            {book.isPhysical ? 'Physical Book' : 'Digital Resource'}
          </span>

          <button
            onClick={handleShare}
            className="p-1 rounded-full text-stone-400 hover:text-[#C9A227] transition-colors"
            title="Share Resource"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Book Title & Author */}
        <h3 className="font-extrabold text-base sm:text-lg text-stone-900 dark:text-white leading-snug font-sans tracking-tight group-hover:text-[#C9A227] transition-colors mb-1">
          {book.title}
        </h3>
        <p className="text-xs text-[#C9A227] dark:text-[#DDB83C] font-bold mb-3">
          By {book.author}
        </p>

        {/* Synopsis */}
        <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-3 leading-relaxed mb-4">
          {book.desc}
        </p>
      </div>

      {/* Footer Info & Action */}
      <div className="pt-3.5 border-t border-stone-200/60 dark:border-stone-800/80 space-y-3">
        {/* Shelf location / Physical Availability badge */}
        <div className="flex items-center justify-between text-[11px]">
          {book.isPhysical ? (
            <div className="flex items-center gap-1.5 text-stone-600 dark:text-stone-300">
              <MapPin className="w-3.5 h-3.5 text-[#C9A227]" />
              <span className="font-medium truncate max-w-[150px]">
                {book.rackLocation || 'General Section'}
              </span>
            </div>
          ) : (
            <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Universal Digital Access
            </span>
          )}

          {book.isPhysical && (
            <span
              className={`font-extrabold flex items-center gap-1 ${
                isAvailable ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'
              }`}
            >
              {isAvailable ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{book.availableCopies} available</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Checked out</span>
                </>
              )}
            </span>
          )}
        </div>

        {/* Primary CTA Button */}
        {book.isDigital && book.href ? (
          <a
            href={book.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#1E1B4B] dark:bg-stone-900 hover:bg-[#C9A227] dark:hover:bg-[#C9A227] text-[#C9A227] hover:text-stone-950 border border-[#C9A227]/40 font-bold text-xs shadow transition-all cursor-pointer"
          >
            <span>Access Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <button
            onClick={() => onOpenReader(book)}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-gradient-to-r from-[#C9A227] to-[#DDB83C] hover:from-[#DDB83C] hover:to-[#F0CF5C] text-stone-950 font-black text-xs uppercase tracking-wider shadow cursor-pointer transition-all"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Read In E-Reader</span>
          </button>
        )}
      </div>
    </article>
  );
}
