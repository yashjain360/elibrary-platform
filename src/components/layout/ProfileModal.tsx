'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  X,
  User as UserIcon,
  Clock,
  BookOpen,
  Calendar,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Camera,
  LogOut,
  RefreshCw,
} from 'lucide-react';
import { User, BookLoan } from '@/types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onLogout: () => void;
}

export default function ProfileModal({ isOpen, onClose, user, onLogout }: ProfileModalProps) {
  const [sessionSecs, setSessionSecs] = useState(0);
  const [loans, setLoans] = useState<BookLoan[]>([]);
  const [loadingLoans, setLoadingLoans] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    // Track active session seconds
    const interval = setInterval(() => {
      setSessionSecs((prev) => prev + 1);
    }, 1000);

    // Fetch user loans
    if (user?.username) {
      setLoadingLoans(true);
      fetch(`/api/circulation/loans?username=${user.username}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.loans) setLoans(data.loans);
        })
        .catch(console.error)
        .finally(() => setLoadingLoans(false));
    }

    return () => clearInterval(interval);
  }, [isOpen, user?.username]);

  if (!isOpen || !user) return null;

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}m ${remainingSecs}s`;
  };

  const activeLoans = loans.filter((l) => l.status === 'ACTIVE' || l.status === 'OVERDUE');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#F6F1E4] dark:bg-[#0D1526] text-stone-900 dark:text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-purple-900/20 dark:border-amber-500/30">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-purple-900/10 dark:bg-white/10 hover:bg-purple-900/20 flex items-center justify-center text-purple-900 dark:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Avatar & Name */}
        <div className="text-center mb-6">
          <div className="relative w-20 h-20 mx-auto mb-3">
            {user.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-amber-500 shadow-md"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-purple-700 to-amber-500 flex items-center justify-center text-white text-2xl font-bold border-4 border-amber-500 shadow-md">
                {user.name.charAt(0)}
              </div>
            )}
            <button
              className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center shadow border-2 border-white cursor-pointer hover:bg-amber-400"
              title="Change Photo"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>

          <h2 className="font-extrabold text-xl text-purple-950 dark:text-white font-sans tracking-tight">{user.name}</h2>
          <div className="flex items-center justify-center gap-2 mt-1">
            <span className="text-xs font-bold bg-purple-700 text-white px-2.5 py-0.5 rounded-full">
              {user.roleLabel}
            </span>
            <span className="text-xs text-stone-500 dark:text-purple-200">ID: {user.username}</span>
          </div>
        </div>

        {/* User Metadata Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs mb-5 bg-white/60 dark:bg-white/5 p-3.5 rounded-2xl border border-purple-900/10 dark:border-white/10">
          {user.className && (
            <div>
              <span className="text-stone-500 dark:text-purple-300 font-bold block">Class & Section:</span>
              <span className="font-extrabold text-purple-900 dark:text-amber-400 text-sm">
                Class {user.className} {user.section || ''}
              </span>
            </div>
          )}
          {user.subject && (
            <div>
              <span className="text-stone-500 dark:text-purple-300 font-bold block">Subject / Dept:</span>
              <span className="font-extrabold text-purple-900 dark:text-amber-400 text-sm">{user.subject}</span>
            </div>
          )}
          <div>
            <span className="text-stone-500 dark:text-purple-300 font-bold block">Email:</span>
            <span className="font-semibold truncate block">{user.email || '—'}</span>
          </div>
          <div>
            <span className="text-stone-500 dark:text-purple-300 font-bold block">Mobile:</span>
            <span className="font-semibold block">{user.mobile || '—'}</span>
          </div>
        </div>

        {/* Active Session Timer */}
        <div className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white p-4 rounded-2xl mb-5 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-purple-200 uppercase tracking-wider">Active Session Time</p>
              <p className="text-lg font-extrabold font-mono text-amber-400">{formatTime(sessionSecs)}</p>
            </div>
          </div>
          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
            Live Synced
          </span>
        </div>

        {/* Currently Issued Physical Books */}
        <div className="bg-white/80 dark:bg-white/5 p-4 rounded-2xl mb-5 border border-purple-900/10 dark:border-white/10">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-bold text-stone-700 dark:text-purple-200 uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-pink-600" /> Active Loans ({activeLoans.length})
            </h4>
            {loadingLoans && <RefreshCw className="w-3.5 h-3.5 animate-spin text-purple-600" />}
          </div>

          {activeLoans.length === 0 ? (
            <p className="text-xs text-stone-500 dark:text-stone-400 italic">No physical books currently checked out.</p>
          ) : (
            <div className="space-y-2.5 max-h-40 overflow-y-auto">
              {activeLoans.map((loan) => {
                const isOverdue = new Date(loan.dueDate) < new Date();
                return (
                  <div
                    key={loan.id}
                    className="p-2.5 rounded-xl bg-purple-50/50 dark:bg-white/5 border border-purple-900/10 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <strong className="block text-purple-950 dark:text-white font-bold">{loan.bookTitle}</strong>
                      <span className="text-stone-500 dark:text-stone-400 text-[11px] block">
                        Due: {new Date(loan.dueDate).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                    <div>
                      {isOverdue ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 font-bold text-[10px]">
                          <AlertCircle className="w-3 h-3" /> Overdue (₹{loan.fineAmount})
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-[10px]">
                          <CheckCircle2 className="w-3 h-3" /> Active
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Resources Visited */}
        <div className="bg-white/80 dark:bg-white/5 p-4 rounded-2xl mb-6 border border-purple-900/10 dark:border-white/10">
          <h4 className="text-xs font-bold text-stone-700 dark:text-purple-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-amber-500" /> Recent Activity History
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {(user.visitedResources || ['National Digital Library of India (NDLI)', 'StoryWeaver', 'CBSE Academic']).map((item) => (
              <span
                key={item}
                className="text-[11px] bg-purple-100 dark:bg-purple-900/40 text-purple-900 dark:text-purple-200 px-2.5 py-1 rounded-full font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-purple-900/10 dark:border-white/10">
          {user.role === 'admin' && (
            <Link
              href="/admin"
              onClick={onClose}
              className="text-xs font-bold text-purple-700 dark:text-amber-400 hover:underline flex items-center gap-1"
            >
              <ShieldCheck className="w-4 h-4" /> Open Full Admin Suite →
            </Link>
          )}
          {user.role === 'teacher' && (
            <Link
              href="/faculty"
              onClick={onClose}
              className="text-xs font-bold text-purple-700 dark:text-amber-400 hover:underline"
            >
              Open Faculty Suite →
            </Link>
          )}
          {user.role === 'student' && (
            <Link
              href="/student"
              onClick={onClose}
              className="text-xs font-bold text-purple-700 dark:text-amber-400 hover:underline"
            >
              Open Student Desk →
            </Link>
          )}

          <button
            onClick={() => {
              onClose();
              onLogout();
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-50 dark:bg-red-950/40 hover:bg-red-100 text-red-700 dark:text-red-300 font-bold text-xs cursor-pointer transition-colors ml-auto"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
