'use client';

import React from 'react';
import { Sparkles, BookOpen, Trophy, ShieldCheck, Newspaper, Award } from 'lucide-react';

export default function MarqueeTicker() {
  const items = [
    { text: 'Sunbeam Sarnath E-Library 2026–27 Live', icon: Sparkles },
    { text: 'National Digital Library of India (NDLI) Gateway Active', icon: BookOpen },
    { text: 'CBSE Class 10 & 12 Board Exam Corner Updated', icon: Award },
    { text: 'Annual 20-Book Reading Challenge: 68% Completed', icon: Trophy },
    { text: 'Pedagogical Teacher Periodicals & NCERT Journals Ready', icon: Newspaper },
    { text: 'Librarian Desk POS & Self-Service 1-Click Renewals', icon: ShieldCheck },
    { text: 'LibriAI 24/7 Academic Study Copilot Activated', icon: Sparkles },
  ];

  return (
    <div className="w-full bg-[#1E1B4B] dark:bg-[#08070F] text-[#F8F6F2] py-2.5 overflow-hidden border-y border-[#C9A227]/30 shadow-md">
      <div className="animate-marquee flex items-center gap-8">
        {[...items, ...items, ...items].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center gap-2 shrink-0 text-xs font-bold tracking-wide">
              <Icon className="w-3.5 h-3.5 text-[#C9A227]" />
              <span className="text-stone-200">{item.text}</span>
              <span className="text-[#C9A227]/60 ml-4 font-mono">•</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
