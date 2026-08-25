'use client';

import React, { useState } from 'react';
import {
  Search,
  Mic,
  MicOff,
  Sparkles,
  BookOpen,
  Newspaper,
  Bot,
  Baby,
  GraduationCap,
  FileText,
  Layers,
  X,
} from 'lucide-react';
import { Book } from '@/types';
import MotionReveal from '@/components/ui/MotionReveal';

interface SearchSectionProps {
  books: Book[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export default function SearchSection({
  books,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: SearchSectionProps) {
  const [isListening, setIsListening] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const categories = [
    { id: 'all', label: 'All Catalog', icon: Layers },
    { id: 'library', label: 'Digital Repositories', icon: BookOpen },
    { id: 'news', label: 'Newspapers & Current Affairs', icon: Newspaper },
    { id: 'ai', label: 'AI Study Tools', icon: Bot },
    { id: 'kids', label: 'Kids Zone (Classes 1–5)', icon: Baby },
    { id: 'exam', label: 'Exam Corner & CBSE', icon: GraduationCap },
    { id: 'periodicals', label: 'Teacher Periodicals', icon: FileText },
  ];

  // Voice Search via Web Speech API
  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice search is not supported on this browser. Please type your query.');
      return;
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      onSearchChange(transcript);
      setIsListening(false);
    };

    recognition.start();
  };

  const suggestions = searchQuery.trim()
    ? books
        .filter((b) => b.title.toLowerCase().includes(searchQuery.toLowerCase().trim()))
        .slice(0, 5)
    : [];

  return (
    <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-10 scroll-mt-24">
      <MotionReveal direction="up" delay={0.1}>
        <div className="bg-white dark:bg-[#151412] p-6 sm:p-8 rounded-3xl border border-[#C9A227]/30 shadow-xl space-y-6">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-[#C9A227] flex items-center gap-1.5 mb-1">
                <Sparkles className="w-3.5 h-3.5" /> Live Knowledge Discovery
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-sans tracking-tight text-stone-900 dark:text-white">
                Explore The Sunbeam Sarnath Digital & Physical Catalog
              </h2>
            </div>
          </div>

          {/* Search Input Bar */}
          <div className="relative">
            <div className="flex items-center gap-3 bg-stone-50 dark:bg-[#0C0B0A] border-2 border-[#C9A227]/30 focus-within:border-[#C9A227] rounded-2xl p-3 sm:p-4 transition-all shadow-inner">
              <Search className="w-5 h-5 text-[#C9A227] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search by title, author, subject, rack location, NCERT curriculum (e.g., Physics, Class 10)..."
                className="w-full bg-transparent text-stone-900 dark:text-white text-sm sm:text-base outline-none font-medium placeholder:text-stone-400"
              />

              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="p-1 rounded-full text-stone-400 hover:text-stone-600 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={handleVoiceSearch}
                className={`p-2 rounded-xl transition-all cursor-pointer ${
                  isListening
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-[#C9A227]/15 hover:bg-[#C9A227]/30 text-[#C9A227]'
                }`}
                title="Voice Search"
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            </div>

            {/* Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 z-20 mt-2 bg-white dark:bg-[#151412] border border-[#C9A227]/30 rounded-2xl shadow-2xl p-2 space-y-1">
                {suggestions.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => {
                      onSearchChange(b.title);
                      setShowSuggestions(false);
                    }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-stone-50 dark:hover:bg-stone-900 flex items-center justify-between text-xs transition-colors cursor-pointer"
                  >
                    <span className="font-bold text-stone-900 dark:text-white">{b.title}</span>
                    <span className="text-[10px] text-[#C9A227] font-semibold">{b.author}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              const count =
                cat.id === 'all'
                  ? books.length
                  : books.filter((b) => b.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-extrabold whitespace-nowrap cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#C9A227] to-[#DDB83C] text-stone-950 shadow-md scale-102 font-black'
                      : 'bg-stone-100 dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-[#C9A227]/15 hover:text-[#C9A227] border border-stone-200 dark:border-stone-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isSelected ? 'bg-stone-950/20 text-stone-950' : 'bg-stone-200 dark:bg-stone-800 text-stone-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
