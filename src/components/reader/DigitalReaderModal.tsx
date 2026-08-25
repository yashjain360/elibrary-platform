'use client';

import React, { useState } from 'react';
import {
  X,
  BookOpen,
  ZoomIn,
  ZoomOut,
  Moon,
  Sun,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Share2,
} from 'lucide-react';
import { Book } from '@/types';

interface DigitalReaderModalProps {
  book: Book | null;
  onClose: () => void;
}

export default function DigitalReaderModal({ book, onClose }: DigitalReaderModalProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [readerTheme, setReaderTheme] = useState<'paper' | 'dark' | 'sepia'>('paper');
  const [notes, setNotes] = useState('');

  if (!book) return null;

  const totalPages = 14;

  const getThemeBg = () => {
    if (readerTheme === 'dark') return 'bg-slate-950 text-slate-100';
    if (readerTheme === 'sepia') return 'bg-[#F4ECD8] text-[#5B4636]';
    return 'bg-[#FCFBF7] text-stone-900';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-purple-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl h-[92vh] bg-[#F6F1E4] dark:bg-[#0D1526] rounded-3xl shadow-2xl border border-purple-900/20 dark:border-amber-500/30 flex flex-col overflow-hidden">
        {/* Reader Top Toolbar */}
        <div className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white p-3.5 flex items-center justify-between gap-3 shadow-md shrink-0">
          <div className="flex items-center gap-3 truncate">
            <BookOpen className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="truncate">
              <h3 className="font-extrabold text-sm truncate font-sans tracking-tight">{book.title}</h3>
              <p className="text-[11px] text-purple-200 truncate">{book.author}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Zoom Controls */}
            <div className="hidden sm:flex items-center bg-white/10 rounded-full px-2 py-1 gap-1 text-xs">
              <button
                onClick={() => setZoom(Math.max(75, zoom - 15))}
                className="p-1 hover:text-amber-300 cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-[10px] w-8 text-center">{zoom}%</span>
              <button
                onClick={() => setZoom(Math.min(150, zoom + 15))}
                className="p-1 hover:text-amber-300 cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Theme selector */}
            <div className="flex items-center bg-white/10 rounded-full p-1 gap-1 text-xs">
              <button
                onClick={() => setReaderTheme('paper')}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${readerTheme === 'paper' ? 'bg-white text-stone-950' : 'text-purple-200'}`}
              >
                Paper
              </button>
              <button
                onClick={() => setReaderTheme('sepia')}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${readerTheme === 'sepia' ? 'bg-[#EBDDBB] text-stone-900' : 'text-purple-200'}`}
              >
                Sepia
              </button>
              <button
                onClick={() => setReaderTheme('dark')}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${readerTheme === 'dark' ? 'bg-slate-800 text-white' : 'text-purple-200'}`}
              >
                Dark
              </button>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Reader Center Canvas */}
        <div className="flex-1 overflow-auto p-4 sm:p-8 flex items-center justify-center bg-stone-200 dark:bg-slate-950">
          <div
            className={`w-full max-w-3xl min-h-[500px] p-8 sm:p-12 rounded-2xl shadow-2xl border border-black/10 transition-all ${getThemeBg()}`}
            style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}
          >
            {/* Book Header in Canvas */}
            <div className="border-b border-current/15 pb-4 mb-6 flex justify-between items-center text-xs opacity-75">
              <span>Chapter {currentPage}: Foundational Concepts</span>
              <span>Sunbeam School Digital Repository</span>
            </div>

            <div className="space-y-4 font-sans tracking-tight leading-relaxed text-sm sm:text-base">
              <h2 className="text-2xl font-black">{book.title}</h2>
              <h4 className="text-xs font-sans font-bold uppercase tracking-wider text-amber-600">
                Author: {book.author} • Category: {book.tag}
              </h4>

              <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-purple-800">
                {book.desc}
              </p>

              <p>
                Academic learning requires active intellectual engagement. When navigating this digital edition, students are encouraged to annotate key theorems, synthesize arguments into study outlines, and verify primary sources via the national digital repositories linked in the Sunbeam catalog.
              </p>

              <div className="p-4 rounded-xl bg-current/5 border border-current/10 my-6 font-sans text-xs">
                <strong>💡 Study Companion Note:</strong> Physical hardcopies of this work are also cataloged in the Sunbeam Sarnath library under <em>{book.rackLocation || 'General Reference Section'}</em> with barcode catalog tracking.
              </div>

              <p>
                "Education is the most powerful weapon which you can use to change the world." Reference textbooks, journals, and peer-reviewed materials form the cornerstone of experiential discovery.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Pagination & Notes Drawer */}
        <div className="bg-white dark:bg-slate-900 border-t border-purple-900/10 dark:border-slate-800 p-3 px-6 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-full border border-purple-900/20 dark:border-slate-700 disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-bold text-stone-700 dark:text-purple-200">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-full border border-purple-900/20 dark:border-slate-700 disabled:opacity-30 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <span className="text-[11px] text-stone-500 dark:text-stone-400 font-medium hidden sm:inline">
            Press Arrow Keys ← → to turn pages
          </span>
        </div>
      </div>
    </div>
  );
}
