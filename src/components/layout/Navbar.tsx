'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Search,
  MessageSquare,
  BookmarkPlus,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  Menu,
  X,
} from 'lucide-react';
import { User } from '@/types';
import { useSearch } from '@/components/ui/GlobalSearch';

interface NavbarProps {
  user: User | null;
  onOpenLibrarianChat: () => void;
  onOpenRequisitionModal: () => void;
}

export default function Navbar({
  user,
  onOpenLibrarianChat,
  onOpenRequisitionModal,
}: NavbarProps) {
  const { openSearch } = useSearch();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 w-full glass-nav border-b border-[#C9A227]/20 transition-all duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & School Branding */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group cursor-pointer min-w-0">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#1E1B4B] via-[#4C1D95] to-[#C9A227] flex items-center justify-center text-white shadow-md sm:shadow-lg border border-[#C9A227]/40 group-hover:scale-105 transition-transform shrink-0">
              <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-[#F8F6F2]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-extrabold text-sm sm:text-lg md:text-xl tracking-tight text-stone-900 dark:text-white font-sans leading-none truncate">
                  SUNBEAM SARNATH
                </span>
                <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider bg-[#C9A227]/20 text-[#C9A227] px-1.5 sm:px-2 py-0.5 rounded-full border border-[#C9A227]/30 shrink-0">
                  E-Library
                </span>
              </div>
              <p className="text-[9px] sm:text-[11px] text-stone-500 dark:text-stone-400 font-semibold tracking-wider uppercase mt-0.5 sm:mt-1 truncate">
                Institutional Knowledge & Circulation OS
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-bold tracking-wide">
            <a
              href="/#catalog"
              className="text-stone-700 dark:text-stone-200 hover:text-[#C9A227] transition-colors py-1 cursor-pointer"
            >
              Digital Catalog
            </a>
            <a
              href="/#authors"
              className="text-stone-700 dark:text-stone-200 hover:text-[#C9A227] transition-colors py-1 cursor-pointer"
            >
              Authors of the Month
            </a>
            <a
              href="/#bulletin"
              className="text-stone-700 dark:text-stone-200 hover:text-[#C9A227] transition-colors py-1 cursor-pointer"
            >
              School Bulletins
            </a>

            {/* Role Dedicated Dashboards */}
            {user?.role === 'admin' && (
              <Link
                href="/admin"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C9A227]/15 text-[#C9A227] border border-[#C9A227]/40 hover:bg-[#C9A227]/25 transition-all"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Command Center</span>
              </Link>
            )}

            {user?.role === 'teacher' && (
              <Link
                href="/faculty"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1E1B4B]/10 dark:bg-purple-900/30 text-purple-900 dark:text-purple-300 border border-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-all"
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Faculty Suite</span>
              </Link>
            )}

            {user?.role === 'student' && (
              <Link
                href="/student"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-900/10 dark:bg-blue-900/30 text-blue-900 dark:text-blue-300 border border-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-all"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Student Desk</span>
              </Link>
            )}
          </nav>

          {/* Right Actions: Requisition & Talk to Librarian */}
          <div className="hidden md:flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenRequisitionModal}
              className="flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-stone-300 dark:border-stone-700 hover:border-[#C9A227] text-stone-800 dark:text-stone-200 text-xs font-bold transition-all cursor-pointer"
            >
              <BookmarkPlus className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>Book Requisition</span>
            </button>

            <button
              onClick={onOpenLibrarianChat}
              className="flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#1E1B4B] dark:bg-stone-900 border border-[#C9A227]/40 hover:border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227]/10 text-xs font-bold transition-all shadow cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Talk to Librarian</span>
            </button>
          </div>

          {/* Mobile Search & Menu Toggle Buttons */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              onClick={openSearch}
              className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl border border-[#C9A227]/30 text-[#C9A227] hover:bg-[#C9A227]/10 transition-colors"
              aria-label="Open Search"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl text-stone-800 dark:text-white hover:bg-stone-200 dark:hover:bg-stone-800 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#151412] border-b border-[#C9A227]/20 p-4 space-y-2.5 animate-in fade-in duration-200 text-xs font-bold shadow-xl">
          <a
            href="/#catalog"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-stone-800 dark:text-white hover:text-[#C9A227] border-b border-stone-100 dark:border-stone-900"
          >
            📚 Digital Catalog & Textbook Library
          </a>
          <a
            href="/#authors"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-stone-800 dark:text-white hover:text-[#C9A227] border-b border-stone-100 dark:border-stone-900"
          >
            ✍️ Authors of the Month & Spotlights
          </a>
          <a
            href="/#bulletin"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-stone-800 dark:text-white hover:text-[#C9A227] border-b border-stone-100 dark:border-stone-900"
          >
            📢 School Bulletins & Library Circulars
          </a>

          {/* Role links on mobile */}
          <div className="grid grid-cols-3 gap-2 py-2">
            <Link
              href="/student"
              onClick={() => setMobileMenuOpen(false)}
              className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-blue-950/20 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border border-blue-900/20 text-center"
            >
              <GraduationCap className="w-4 h-4 mb-1" />
              <span className="text-[10px]">Student</span>
            </Link>
            <Link
              href="/faculty"
              onClick={() => setMobileMenuOpen(false)}
              className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-purple-950/20 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 border border-purple-900/20 text-center"
            >
              <Briefcase className="w-4 h-4 mb-1" />
              <span className="text-[10px]">Faculty</span>
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-amber-950/20 dark:bg-[#C9A227]/20 text-[#C9A227] border border-[#C9A227]/30 text-center"
            >
              <ShieldCheck className="w-4 h-4 mb-1" />
              <span className="text-[10px]">Admin</span>
            </Link>
          </div>

          <div className="pt-2 border-t border-stone-200 dark:border-stone-800 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRequisitionModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#C9A227]/40 text-stone-900 dark:text-white hover:bg-[#C9A227]/10"
            >
              <BookmarkPlus className="w-4 h-4 text-[#C9A227]" />
              <span>Book Requisition Request</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLibrarianChat();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#1E1B4B] text-[#C9A227] border border-[#C9A227]/40"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Talk to Librarian</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
