'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Library,
  Newspaper,
  Bot,
  Baby,
  GraduationCap,
  BookmarkCheck,
  MessageSquare,
  ShieldCheck,
  Menu,
  X,
  Compass,
  FileSpreadsheet,
} from 'lucide-react';
import { User } from '@/types';

interface NavbarProps {
  user: User | null;
  onOpenLibrarianChat: () => void;
  onOpenRequisitionModal: () => void;
}

export default function Navbar({ user, onOpenLibrarianChat, onOpenRequisitionModal }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Catalog', href: '#catalog', icon: Compass },
    { label: 'Libraries', href: '#digital-libraries', icon: Library },
    { label: 'Newspapers', href: '#newspapers', icon: Newspaper },
    { label: 'AI Tools', href: '#ai-tools', icon: Bot },
    { label: 'Kids Zone', href: '#kids-zone', icon: Baby },
    { label: 'Exam Corner', href: '#exam-corner', icon: GraduationCap },
    { label: 'Periodicals', href: '#periodicals', icon: BookOpen },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F6F1E4]/90 dark:bg-[#0D1526]/90 backdrop-blur-md border-b border-purple-900/10 dark:border-amber-500/20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo & School Header */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-purple-700 to-amber-500 flex items-center justify-center text-white shadow-md border-2 border-amber-400/80 group-hover:scale-105 transition-transform">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg sm:text-xl text-purple-900 dark:text-white leading-tight font-serif tracking-tight">
              Sunbeam School, Sarnath
            </h1>
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              Institutional Digital Library & Knowledge OS
            </p>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-stone-700 dark:text-purple-100 hover:text-purple-900 dark:hover:text-amber-300 hover:bg-purple-600/10 dark:hover:bg-purple-900/30 transition-all"
              >
                <Icon className="w-3.5 h-3.5 text-pink-600 dark:text-pink-400" />
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Action buttons */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={onOpenRequisitionModal}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-purple-900/20 dark:border-amber-500/30 text-xs font-bold text-purple-900 dark:text-amber-400 hover:bg-purple-50 dark:hover:bg-slate-700 cursor-pointer shadow-sm transition-all"
          >
            <BookmarkCheck className="w-3.5 h-3.5" /> Book Requisition
          </button>

          <button
            onClick={onOpenLibrarianChat}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white text-xs font-bold shadow-sm cursor-pointer transition-all"
          >
            <MessageSquare className="w-3.5 h-3.5 text-amber-400" /> Talk to Librarian
          </button>

          {/* Role Dashboard Quick Link */}
          {user?.role === 'admin' && (
            <Link
              href="/admin"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-900 text-xs font-extrabold shadow-sm transition-all"
            >
              <ShieldCheck className="w-3.5 h-3.5" /> Admin Center
            </Link>
          )}
          {user?.role === 'teacher' && (
            <Link
              href="/faculty"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-sm transition-all"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" /> Faculty Suite
            </Link>
          )}
          {user?.role === 'student' && (
            <Link
              href="/student"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold shadow-sm transition-all"
            >
              <GraduationCap className="w-3.5 h-3.5" /> Student Desk
            </Link>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-purple-900 dark:text-white rounded-lg hover:bg-purple-100 dark:hover:bg-slate-800"
          aria-label="Toggle navigation"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#F6F1E4] dark:bg-[#0D1526] border-b border-purple-900/20 px-4 py-4 space-y-2">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2 rounded-lg text-sm font-bold text-stone-800 dark:text-purple-100 hover:bg-purple-600/10"
              >
                <Icon className="w-4 h-4 text-pink-600" />
                {item.label}
              </a>
            );
          })}
          <div className="pt-3 border-t border-purple-900/10 flex flex-col gap-2">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenRequisitionModal();
              }}
              className="w-full text-left py-2 px-3 bg-white dark:bg-slate-800 rounded-lg text-xs font-bold text-purple-900 dark:text-amber-400"
            >
              📖 Submit Book Requisition
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenLibrarianChat();
              }}
              className="w-full text-left py-2 px-3 bg-purple-700 text-white rounded-lg text-xs font-bold"
            >
              💬 Talk to Librarian
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
