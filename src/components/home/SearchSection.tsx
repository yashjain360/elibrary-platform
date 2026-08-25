'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, Mic, MicOff, Filter, Library, Newspaper, Bot, Baby, GraduationCap, BookOpen, X } from 'lucide-react';
import { Book, BookCategory } from '@/types';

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
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const categories: Array<{ id: string; label: string; icon: any }> = [
    { id: 'all', label: 'All Resources', icon: BookOpen },
    { id: 'library', label: 'Digital Libraries', icon: Library },
    { id: 'news', label: 'Newspapers', icon: Newspaper },
    { id: 'ai', label: 'AI Tools', icon: Bot },
    { id: 'kids', label: 'Kids Zone', icon: Baby },
    { id: 'exam', label: 'Exam Corner', icon: GraduationCap },
    { id: 'periodicals', label: 'Periodicals', icon: BookOpen },
  ];

  // Voice Search via Web Speech API
  const handleVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice recognition is not supported by your current browser. Please try Chrome or Edge.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      onSearchChange(transcript);
      setShowSuggestions(true);
    };

    recognition.start();
  };

  // Close suggestions when clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = searchQuery.trim()
    ? books
        .filter(
          (b) =>
            b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
            b.tag.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 6)
    : [];

  return (
    <div id="catalog" className="max-w-7xl mx-auto px-4 -mt-8 relative z-30">
      <div className="bg-[#F6F1E4] dark:bg-[#101A30] rounded-3xl p-6 shadow-2xl border border-purple-900/15 dark:border-amber-500/20 backdrop-blur-xl">
        {/* Search Input Bar */}
        <div ref={searchContainerRef} className="relative mb-5">
          <div className="flex items-center gap-3 bg-white dark:bg-slate-900/90 rounded-full px-5 py-3 shadow-inner border border-purple-900/15 dark:border-white/10 focus-within:ring-2 focus-within:ring-purple-600 dark:focus-within:ring-amber-400 transition-all">
            <Search className="w-5 h-5 text-purple-900 dark:text-amber-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search by book title, author, subject, NCERT grade, or physical shelf..."
              className="w-full bg-transparent text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-500 text-sm sm:text-base outline-none font-medium"
            />

            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="text-stone-400 hover:text-stone-700 dark:hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Voice Mic Button */}
            <button
              onClick={handleVoiceSearch}
              className={`p-2.5 rounded-full text-white cursor-pointer transition-all shadow-sm shrink-0 ${
                isListening
                  ? 'bg-red-500 animate-pulse'
                  : 'bg-gradient-to-r from-purple-700 to-pink-600 hover:scale-105'
              }`}
              title="Voice Search (English / Hindi)"
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          </div>

          {/* Suggestions Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-purple-900/15 dark:border-amber-500/30 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="p-2 text-[11px] font-extrabold uppercase tracking-wider text-purple-900 dark:text-amber-400 bg-purple-50 dark:bg-slate-800 border-b border-purple-100 dark:border-slate-700">
                Matching Catalog Titles & Repositories
              </div>
              <div className="divide-y divide-stone-100 dark:divide-slate-800">
                {suggestions.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSearchChange(item.title);
                      setShowSuggestions(false);
                    }}
                    className="w-full text-left p-3 hover:bg-purple-50 dark:hover:bg-slate-800 flex items-center justify-between gap-3 text-xs cursor-pointer transition-colors"
                  >
                    <div>
                      <strong className="block text-purple-950 dark:text-white font-bold">{item.title}</strong>
                      <span className="text-stone-500 dark:text-stone-400 text-[11px]">{item.author}</span>
                    </div>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-900 dark:text-purple-300">
                      {item.tag}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-purple-800 dark:bg-amber-500 text-white dark:text-stone-950 shadow-md scale-105'
                    : 'bg-white/80 dark:bg-slate-800 text-stone-700 dark:text-purple-200 border border-purple-900/10 dark:border-white/10 hover:bg-purple-100'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-300 dark:text-purple-950' : 'text-pink-600'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
