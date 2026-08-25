'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  X,
  Sparkles,
  BookOpen,
  User,
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  FileSpreadsheet,
  Newspaper,
  BookmarkPlus,
  BookMarked,
} from 'lucide-react';
import { Book } from '@/types';

interface SearchContextType {
  isOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  toggleSearch: () => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
}

export function SearchProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openSearch = () => setIsOpen(true);
  const closeSearch = () => setIsOpen(false);
  const toggleSearch = () => setIsOpen((prev) => !prev);

  // Global Keyboard shortcut listener for Cmd+K and Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        e.stopPropagation();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, []);

  return (
    <SearchContext.Provider value={{ isOpen, openSearch, closeSearch, toggleSearch }}>
      {children}
      <GlobalSearchModal isOpen={isOpen} onClose={closeSearch} />
    </SearchContext.Provider>
  );
}

function GlobalSearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      fetch('/api/books')
        .then((res) => res.json())
        .then((data) => {
          if (data.books) setBooks(data.books);
        })
        .catch(console.error);
      return () => {
        document.body.style.overflow = 'unset';
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const matchingBooks = q
    ? books.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.tag.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q) ||
          (b.rackLocation && b.rackLocation.toLowerCase().includes(q))
      )
    : books.slice(0, 5);

  const quickLinks = [
    { label: 'Student Knowledge Desk', href: '/student', icon: GraduationCap, badge: 'Portal' },
    { label: 'Faculty & Employee Suite', href: '/faculty', icon: Briefcase, badge: 'Suite' },
    { label: 'Librarian Command Center', href: '/admin', icon: ShieldCheck, badge: 'Admin' },
    { label: 'Official Login & ID Recovery', href: '/login', icon: User, badge: 'Auth' },
  ];

  const handleSelect = (url: string) => {
    onClose();
    router.push(url);
  };

  return (
    <div
      data-lenis-prevent
      onWheel={(e) => e.stopPropagation()}
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overscroll-contain"
    >
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Box */}
      <div
        data-lenis-prevent
        className="relative bg-white dark:bg-[#151412] rounded-3xl border-2 border-[#C9A227]/40 shadow-2xl max-w-2xl w-full overflow-hidden z-10 overscroll-contain"
      >
        {/* Search Input Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 dark:border-stone-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#C9A227] shrink-0" />
          <input
            type="text"
            placeholder="Search books, NCERT, NDLI, author, rack, role portal (e.g. Physics, Wings of Fire, Class 10)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-stone-900 dark:text-white text-sm sm:text-base focus:outline-none placeholder:text-stone-400 font-medium"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-stone-400 hover:text-stone-600 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs bg-stone-100 dark:bg-stone-800 px-2.5 py-1 rounded-md text-stone-500 font-mono border border-stone-200 dark:border-stone-700 cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          className="p-4 max-h-[60vh] overflow-y-auto space-y-4 overscroll-contain"
        >
          {/* Quick Jump Links */}
          {!query && (
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#C9A227] px-2 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Institutional Portals
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {quickLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={link.href}
                      onClick={() => handleSelect(link.href)}
                      className="flex items-center justify-between p-3 rounded-2xl bg-stone-50 dark:bg-stone-900/60 hover:bg-[#C9A227]/10 dark:hover:bg-[#C9A227]/20 border border-stone-200/60 dark:border-stone-800 text-left transition-all cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-[#C9A227]/15 text-[#C9A227] flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-stone-900 dark:text-white group-hover:text-[#C9A227] transition-colors">
                          {link.label}
                        </span>
                      </div>
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#C9A227]/20 text-[#C9A227]">
                        {link.badge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Catalog Matches */}
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-stone-500 dark:text-stone-400 px-2 mb-2">
              {query ? `Matching Library Resources (${matchingBooks.length})` : 'Featured Masterworks'}
            </p>

            {matchingBooks.length === 0 ? (
              <div className="text-center py-8 text-xs text-stone-400">
                No matching books or resources found for "{query}".
              </div>
            ) : (
              <div className="space-y-1.5">
                {matchingBooks.map((book) => (
                  <button
                    key={book.id}
                    onClick={() => {
                      if (book.href) window.open(book.href, '_blank');
                      else handleSelect('/#catalog');
                    }}
                    className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-stone-100 dark:hover:bg-stone-900 border border-transparent hover:border-[#C9A227]/30 text-left transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-purple-900/10 dark:bg-purple-900/30 text-purple-700 dark:text-amber-400 flex items-center justify-center shrink-0">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-stone-900 dark:text-white truncate group-hover:text-[#C9A227] transition-colors">
                          {book.title}
                        </h4>
                        <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
                          By {book.author} • {book.rackLocation || 'Digital E-Book'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 ml-2">
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-purple-200 border border-stone-200 dark:border-stone-700">
                        {book.tag}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#C9A227] group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer Key Hints */}
        <div className="p-3 px-5 bg-stone-50 dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between text-[11px] text-stone-500">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="px-1.5 py-0.5 bg-white dark:bg-stone-800 border rounded font-mono text-[10px]">ESC</kbd> to close
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 bg-white dark:bg-stone-800 border rounded font-mono text-[10px]">↵</kbd> to select
            </span>
          </div>
          <span className="text-[#C9A227] font-bold">Sunbeam School Sarnath E-Library</span>
        </div>
      </div>
    </div>
  );
}
