'use client';

import React, { useState } from 'react';
import { ExternalLink, Bookmark, BookOpen, MapPin, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Book } from '@/types';

interface ResourceCardProps {
  book: Book;
  onOpenReader: (book: Book) => void;
  onBookmarkToggle?: (bookId: string) => void;
}

export default function ResourceCard({ book, onOpenReader, onBookmarkToggle }: ResourceCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
    if (onBookmarkToggle) onBookmarkToggle(book.id);
  };

  return (
    <div className="res-card group flex flex-col justify-between" style={{ borderTop: book.brandColor ? `4px solid ${book.brandColor}` : undefined }}>
      {/* Category Tab Badge */}
      <span className="tab-badge">{book.tag}</span>

      <div>
        {/* Top Icon / Cover Art */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md p-2.5 overflow-hidden border border-black/5"
            style={{
              background: book.brandColor
                ? `linear-gradient(135deg, ${book.brandColor}, #4C1D95)`
                : 'linear-gradient(135deg, #6D28D9, #EC4899)',
            }}
          >
            {book.coverImage ? (
              <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover rounded-lg" />
            ) : (
              <BookOpen className="w-7 h-7 text-white" />
            )}
          </div>

          <button
            onClick={handleBookmark}
            className={`w-9 h-9 rounded-full border border-purple-900/15 dark:border-white/10 flex items-center justify-center transition-all cursor-pointer ${
              isSaved
                ? 'bg-amber-400 text-stone-950 border-amber-400 shadow-sm'
                : 'hover:bg-purple-100 dark:hover:bg-slate-800 text-stone-500'
            }`}
            title="Bookmark this resource"
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-stone-950' : ''}`} />
          </button>
        </div>

        {/* Title & Author */}
        <h3 className="font-extrabold text-base sm:text-lg text-stone-900 dark:text-white leading-snug group-hover:text-purple-700 dark:group-hover:text-amber-400 transition-colors line-clamp-2">
          {book.title}
        </h3>
        <p className="text-xs font-bold text-amber-700 dark:text-amber-400 mt-1 mb-2">
          {book.author}
        </p>

        {/* Description */}
        <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-3 leading-relaxed mb-4">
          {book.desc}
        </p>
      </div>

      {/* Card Footer Details & Actions */}
      <div className="pt-3 border-t border-purple-900/10 dark:border-white/10 space-y-2.5">
        {/* Availability & Physical Shelf locator */}
        <div className="flex items-center justify-between text-[11px]">
          {book.isPhysical ? (
            <span className="flex items-center gap-1 font-semibold text-purple-900 dark:text-purple-200">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span className="truncate max-w-[140px]">{book.rackLocation || 'Physical Shelf'}</span>
            </span>
          ) : (
            <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Universal Digital
            </span>
          )}

          {book.isPhysical && (
            <span
              className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                book.availableCopies > 0
                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                  : 'bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300'
              }`}
            >
              {book.availableCopies > 0 ? `${book.availableCopies} on Shelf` : 'All Issued'}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {book.href ? (
            <a
              href={book.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2 px-3 rounded-full bg-purple-900 hover:bg-purple-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Visit Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <button
              onClick={() => onOpenReader(book)}
              className="flex-1 py-2 px-3 rounded-full bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm transition-all"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>Read Online</span>
            </button>
          )}

          {book.pdfUrl && book.href && (
            <button
              onClick={() => onOpenReader(book)}
              className="p-2 rounded-full bg-purple-100 dark:bg-slate-800 hover:bg-purple-200 text-purple-900 dark:text-amber-400 cursor-pointer"
              title="Open in Document Reader"
            >
              <BookOpen className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
