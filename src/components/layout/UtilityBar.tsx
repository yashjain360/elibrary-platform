'use client';

import React, { useEffect, useState } from 'react';
import { Phone, Mail, Moon, Sun, User as UserIcon, LogOut, IdCard, Sparkles } from 'lucide-react';
import { User } from '@/types';

interface UtilityBarProps {
  user: User | null;
  onOpenProfile: () => void;
  onOpenLogin: () => void;
  onLogout: () => void;
}

export default function UtilityBar({ user, onOpenProfile, onOpenLogin, onLogout }: UtilityBarProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const saved = localStorage.getItem('elibrary-theme') as 'light' | 'dark' | null;
    if (saved) {
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('elibrary-theme', next);
  };

  return (
    <div className="bg-[#4C1D95] text-purple-100 text-xs py-2 px-4 border-b border-purple-800/40">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Contact info */}
        <div className="flex items-center gap-4 flex-wrap">
          <a
            href="tel:+917007416512"
            className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>+91 70074 16512</span>
          </a>
          <span className="opacity-40">|</span>
          <a
            href="mailto:tryambkupadhyay@gmail.com"
            className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-amber-400" />
            <span>tryambkupadhyay@gmail.com</span>
          </a>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full border border-white/20">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="w-5 h-5 rounded-full object-cover" />
              ) : (
                <UserIcon className="w-3.5 h-3.5 text-amber-400" />
              )}
              <span className="font-semibold text-white truncate max-w-[140px]">{user.name}</span>
              <span className="text-[10px] bg-amber-500/30 text-amber-300 font-bold px-1.5 py-0.5 rounded">
                {user.roleLabel}
              </span>
              <button
                onClick={onOpenProfile}
                className="hover:text-amber-300 font-bold ml-1 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <IdCard className="w-3.5 h-3.5" /> Profile
              </button>
              <button
                onClick={onLogout}
                className="hover:text-red-300 ml-1 cursor-pointer transition-colors"
                title="Sign out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLogin}
              className="flex items-center gap-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-900 font-bold px-3 py-1 rounded-full shadow-sm cursor-pointer transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" /> Login Portal
            </button>
          )}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-2.5 py-1 rounded-full border border-white/20 cursor-pointer transition-all text-xs font-semibold"
            aria-label="Toggle dark mode"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5 text-amber-400" /> <span>Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" /> <span>Light</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
