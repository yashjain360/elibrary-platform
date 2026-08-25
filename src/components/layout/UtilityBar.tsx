'use client';

import React from 'react';
import {
  Phone,
  Mail,
  User as UserIcon,
  LogOut,
  Search,
  BookOpen,
} from 'lucide-react';
import { User } from '@/types';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { useSearch } from '@/components/ui/GlobalSearch';

interface UtilityBarProps {
  user: User | null;
  onOpenProfile: () => void;
  onOpenLogin: () => void;
  onLogout: () => void;
}

export default function UtilityBar({
  user,
  onOpenProfile,
  onOpenLogin,
  onLogout,
}: UtilityBarProps) {
  const { openSearch } = useSearch();

  return (
    <div className="bg-[#1E1B4B] dark:bg-[#07060D] text-[#F8F6F2] text-xs border-b border-[#C9A227]/25 relative z-40 transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-1.5 sm:py-2 flex items-center justify-between gap-2">
        {/* Left Side: School Badge / Contact */}
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          <span className="font-extrabold text-[#C9A227] tracking-wider uppercase flex items-center gap-1 text-[11px] sm:text-xs truncate">
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden xs:inline">Sunbeam School Sarnath</span>
            <span className="xs:hidden">Sunbeam</span>
            <span className="hidden sm:inline text-stone-300 font-normal">| E-Library</span>
          </span>
          <div className="hidden lg:flex items-center gap-3 text-stone-300 text-xs">
            <a
              href="tel:+917007416512"
              className="flex items-center gap-1 hover:text-[#C9A227] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#C9A227]" />
              <span>Mr. Tryambk: +91 70074 16512</span>
            </a>
            <span className="text-stone-600">•</span>
            <a
              href="mailto:tryambkupadhyay@gmail.com"
              className="flex items-center gap-1 hover:text-[#C9A227] transition-colors"
            >
              <Mail className="w-3 h-3 text-[#C9A227]" />
              <span>tryambkupadhyay@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Right Side: Global Search Trigger, Theme Toggle & User Status */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Global Search Cmd+K Quick Button */}
          <button
            onClick={openSearch}
            className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 rounded-full bg-white/10 dark:bg-white/5 hover:bg-[#C9A227]/20 border border-[#C9A227]/30 text-stone-200 text-[11px] sm:text-xs font-semibold cursor-pointer transition-all"
            title="Global Search (Cmd+K / Ctrl+K)"
          >
            <Search className="w-3 h-3 text-[#C9A227]" />
            <span className="hidden md:inline">Search OS</span>
            <kbd className="hidden sm:inline text-[9px] sm:text-[10px] font-mono bg-stone-900/60 px-1.5 py-0.5 rounded text-stone-300 border border-white/10">
              ⌘K
            </kbd>
          </button>

          {/* Luxury Theme Toggle */}
          <ThemeToggle />

          {/* User Auth Status Button */}
          {user ? (
            <div className="flex items-center gap-1">
              <button
                onClick={onOpenProfile}
                className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 rounded-full bg-[#C9A227]/20 hover:bg-[#C9A227]/30 border border-[#C9A227]/50 text-stone-100 text-[11px] sm:text-xs font-bold cursor-pointer transition-colors"
              >
                <div className="w-4 h-4 rounded-full bg-[#C9A227] text-stone-950 flex items-center justify-center text-[10px] shrink-0">
                  {user.name.charAt(0)}
                </div>
                <span className="max-w-[80px] sm:max-w-[120px] truncate">{user.name}</span>
                <span className="hidden sm:inline text-[10px] opacity-75 font-normal">({user.roleLabel})</span>
              </button>

              <button
                onClick={onLogout}
                className="p-1 text-stone-400 hover:text-red-400 transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLogin}
              className="flex items-center gap-1 px-2.5 sm:px-3.5 py-1 rounded-full bg-gradient-to-r from-[#C9A227] to-[#DDB83C] hover:from-[#DDB83C] hover:to-[#F0CF5C] text-stone-950 font-black text-[11px] sm:text-xs uppercase tracking-wider shadow cursor-pointer transition-all"
            >
              <UserIcon className="w-3 h-3" />
              <span>Login</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
