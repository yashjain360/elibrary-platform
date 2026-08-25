'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  GraduationCap,
  Sparkles,
  Trophy,
  Flame,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  BookmarkPlus,
  MessageSquare,
  Search,
  BookMarked,
  ArrowRight,
} from 'lucide-react';
import { User, BookLoan, Book } from '@/types';
import UtilityBar from '@/components/layout/UtilityBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DigitalReaderModal from '@/components/reader/DigitalReaderModal';
import TalkToLibrarianModal from '@/components/chat/TalkToLibrarianModal';
import BookRequisitionModal from '@/components/home/BookRequisitionModal';
import ProfileModal from '@/components/layout/ProfileModal';
import LibriAIChatWidget from '@/components/ai/LibriAIChatWidget';

export default function StudentDashboardPage() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loans, setLoans] = useState<BookLoan[]>([]);
  const [recommendations, setRecommendations] = useState<Array<{ book: Book; reason: string; matchScore: number }>>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'loans' | 'history' | 'ai-picks'>('loans');

  // Modals
  const [isReaderOpen, setIsReaderOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isLibrarianChatOpen, setIsLibrarianChatOpen] = useState(false);
  const [isRequisitionOpen, setIsRequisitionOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setCurrentUser(data.user);
          // Fetch student loans
          fetch(`/api/circulation/loans?username=${data.user.username}`)
            .then((res) => res.json())
            .then((lData) => {
              if (lData.loans) setLoans(lData.loans);
            });

          // Fetch personalized recommendations
          fetch(`/api/ai/recommend?username=${data.user.username}`)
            .then((res) => res.json())
            .then((rData) => {
              if (rData.recommendations) setRecommendations(rData.recommendations);
            });
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleRenew = async (loanId: string) => {
    try {
      const res = await fetch('/api/circulation/renew', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ loanId }),
      });
      const data = await res.json();
      if (data.success && data.loan) {
        setLoans((prev) => prev.map((l) => (l.id === loanId ? data.loan : l)));
        alert('Book loan successfully renewed for +14 days!');
      } else {
        alert(data.error || 'Renewal limit reached.');
      }
    } catch (e) {
      alert('Failed to renew loan.');
    }
  };

  const activeLoans = loans.filter((l) => l.status === 'ACTIVE' || l.status === 'OVERDUE');
  const returnedHistory = loans.filter((l) => l.status === 'RETURNED');

  return (
    <div className="min-h-screen bg-[#F6F1E4] dark:bg-[#0D1526] text-stone-900 dark:text-white flex flex-col font-sans">
      <UtilityBar
        user={currentUser}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenLogin={() => {}}
        onLogout={async () => {
          await fetch('/api/auth/logout', { method: 'POST' });
          window.location.href = '/';
        }}
      />
      <Navbar
        user={currentUser}
        onOpenLibrarianChat={() => setIsLibrarianChatOpen(true)}
        onOpenRequisitionModal={() => setIsRequisitionOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 space-y-8">
        {/* Student Welcome Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 text-white p-6 sm:p-8 shadow-xl border border-blue-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2 z-10">
            <div className="inline-flex items-center gap-1.5 bg-amber-400 text-stone-950 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full">
              <GraduationCap className="w-3.5 h-3.5" /> Student Knowledge Desk
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-serif">
              Welcome back, {currentUser?.name || 'Aarav Sharma'}!
            </h1>
            <p className="text-xs sm:text-sm text-blue-200">
              Class {currentUser?.className || '8th'} {currentUser?.section || 'A'} • Sunbeam Sarnath Scholar
            </p>
          </div>

          {/* Gamified Reading Stats */}
          <div className="flex items-center gap-3 z-10 flex-wrap">
            <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15 text-center">
              <span className="flex items-center justify-center gap-1 text-orange-400 font-extrabold text-lg font-mono">
                <Flame className="w-4 h-4 fill-orange-400" /> 7 Days
              </span>
              <span className="text-[10px] text-purple-200 uppercase font-bold tracking-wider">Reading Streak</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15 text-center">
              <span className="flex items-center justify-center gap-1 text-amber-300 font-extrabold text-lg font-mono">
                <Trophy className="w-4 h-4" /> 14/20
              </span>
              <span className="text-[10px] text-purple-200 uppercase font-bold tracking-wider">Annual Goal</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-purple-900/10 dark:border-slate-800 pb-3">
          <button
            onClick={() => setActiveTab('loans')}
            className={`px-5 py-2 rounded-full text-xs font-extrabold cursor-pointer transition-all ${
              activeTab === 'loans'
                ? 'bg-purple-900 text-white shadow'
                : 'bg-white dark:bg-slate-800 text-stone-600 dark:text-purple-200 hover:bg-purple-100'
            }`}
          >
            📚 My Active Loans ({activeLoans.length})
          </button>
          <button
            onClick={() => setActiveTab('ai-picks')}
            className={`px-5 py-2 rounded-full text-xs font-extrabold cursor-pointer transition-all ${
              activeTab === 'ai-picks'
                ? 'bg-purple-900 text-white shadow'
                : 'bg-white dark:bg-slate-800 text-stone-600 dark:text-purple-200 hover:bg-purple-100'
            }`}
          >
            ✨ AI Recommended for You
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-5 py-2 rounded-full text-xs font-extrabold cursor-pointer transition-all ${
              activeTab === 'history'
                ? 'bg-purple-900 text-white shadow'
                : 'bg-white dark:bg-slate-800 text-stone-600 dark:text-purple-200 hover:bg-purple-100'
            }`}
          >
            ⏳ Reading History ({returnedHistory.length})
          </button>
        </div>

        {/* TAB 1: ACTIVE LOANS */}
        {activeTab === 'loans' && (
          <div className="space-y-4">
            <h3 className="font-extrabold text-lg font-serif text-purple-950 dark:text-white">
              Currently Checked Out Books
            </h3>

            {activeLoans.length === 0 ? (
              <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-3xl p-8 border border-purple-900/10 shadow-sm space-y-3">
                <BookOpen className="w-12 h-12 text-purple-400 mx-auto" />
                <h4 className="font-extrabold text-base">No active physical book loans</h4>
                <p className="text-xs text-stone-500 max-w-sm mx-auto">
                  Explore the catalog to discover inspiring biographies, science textbooks, and classic fiction.
                </p>
                <Link
                  href="/#catalog"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-purple-800 text-white text-xs font-bold shadow"
                >
                  <Search className="w-3.5 h-3.5" /> Browse School Catalog
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {activeLoans.map((loan) => {
                  const dueDateObj = new Date(loan.dueDate);
                  const isOverdue = dueDateObj < new Date();
                  const diffDays = Math.ceil((dueDateObj.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

                  return (
                    <div
                      key={loan.id}
                      className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-purple-900/15 dark:border-amber-500/20 shadow-md flex flex-col justify-between"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        {loan.bookCover && (
                          <img
                            src={loan.bookCover}
                            alt={loan.bookTitle}
                            className="w-16 h-24 rounded-xl object-cover shadow border border-purple-900/10 shrink-0"
                          />
                        )}
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider bg-purple-100 dark:bg-purple-950 text-purple-900 dark:text-purple-300 px-2 py-0.5 rounded">
                            Barcode: {loan.copyBarcode || 'BAR-001'}
                          </span>
                          <h4 className="font-extrabold text-base text-purple-950 dark:text-white leading-snug">
                            {loan.bookTitle}
                          </h4>
                          <p className="text-xs text-amber-700 dark:text-amber-400 font-bold">{loan.bookAuthor}</p>
                          <p className="text-[11px] text-stone-500 dark:text-stone-400">
                            Issued: {new Date(loan.issuedAt).toLocaleDateString('en-IN')}
                          </p>
                        </div>
                      </div>

                      {/* Due date countdown & renew button */}
                      <div className="pt-3 border-t border-purple-900/10 dark:border-slate-800 flex items-center justify-between">
                        <div>
                          {isOverdue ? (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600 dark:text-red-400">
                              <AlertCircle className="w-4 h-4" /> Overdue (Fine: ₹{loan.fineAmount})
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                              <Clock className="w-4 h-4" /> Due in {diffDays} days ({dueDateObj.toLocaleDateString('en-IN')})
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => handleRenew(loan.id)}
                          disabled={loan.renewCount >= 2}
                          className="px-4 py-1.5 rounded-full bg-purple-100 dark:bg-purple-950 hover:bg-purple-200 text-purple-900 dark:text-amber-400 text-xs font-extrabold cursor-pointer disabled:opacity-40"
                        >
                          Renew (+14d) {loan.renewCount > 0 && `(${loan.renewCount}/2)`}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: AI PICKS */}
        {activeTab === 'ai-picks' && (
          <div className="space-y-4">
            <h3 className="font-extrabold text-lg font-serif text-purple-950 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" /> Tailored Academic Reading for Class {currentUser?.className || '8th'}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {recommendations.map((rec) => (
                <div
                  key={rec.book.id}
                  className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-purple-900/15 dark:border-amber-500/20 shadow-md flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] bg-amber-500 text-stone-950 font-black px-2 py-0.5 rounded-full">
                        {rec.matchScore}% Match
                      </span>
                      <span className="text-[10px] text-stone-500 font-bold">{rec.book.tag}</span>
                    </div>

                    <h4 className="font-extrabold text-base text-purple-950 dark:text-white mb-1">
                      {rec.book.title}
                    </h4>
                    <p className="text-xs text-amber-700 dark:text-amber-400 font-bold mb-2">{rec.book.author}</p>
                    <p className="text-[11px] text-stone-600 dark:text-stone-300 italic mb-4">
                      "{rec.reason}"
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedBook(rec.book);
                      setIsReaderOpen(true);
                    }}
                    className="w-full py-2 bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white font-bold text-xs rounded-full shadow"
                  >
                    Open Document Reader
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: READING HISTORY */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            <h3 className="font-extrabold text-lg font-serif text-purple-950 dark:text-white">
              Lifetime Borrowing & Reading Record
            </h3>

            {returnedHistory.length === 0 ? (
              <p className="text-xs text-stone-500 italic">No returned loans yet.</p>
            ) : (
              <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-purple-900/15 shadow">
                <table className="w-full text-left text-xs">
                  <thead className="bg-purple-50 dark:bg-slate-800 text-purple-950 dark:text-amber-400 border-b border-purple-100 dark:border-slate-700 font-extrabold">
                    <tr>
                      <th className="p-3.5">Book Title</th>
                      <th className="p-3.5">Author</th>
                      <th className="p-3.5">Issued On</th>
                      <th className="p-3.5">Returned On</th>
                      <th className="p-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-900/10 dark:divide-slate-800">
                    {returnedHistory.map((item) => (
                      <tr key={item.id} className="hover:bg-purple-50/50 dark:hover:bg-slate-800/50">
                        <td className="p-3.5 font-bold text-purple-950 dark:text-white">{item.bookTitle}</td>
                        <td className="p-3.5 text-stone-600 dark:text-stone-300">{item.bookAuthor}</td>
                        <td className="p-3.5">{new Date(item.issuedAt).toLocaleDateString('en-IN')}</td>
                        <td className="p-3.5">{item.returnedAt ? new Date(item.returnedAt).toLocaleDateString('en-IN') : '—'}</td>
                        <td className="p-3.5">
                          <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                            Returned
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />

      {/* Global Modals */}
      <DigitalReaderModal book={selectedBook} onClose={() => setIsReaderOpen(false)} />
      <TalkToLibrarianModal
        isOpen={isLibrarianChatOpen}
        onClose={() => setIsLibrarianChatOpen(false)}
        currentUser={currentUser}
        onOpenLogin={() => {}}
      />
      <BookRequisitionModal
        isOpen={isRequisitionOpen}
        onClose={() => setIsRequisitionOpen(false)}
        currentUser={currentUser}
        onOpenLogin={() => {}}
      />
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        user={currentUser}
        onLogout={async () => {
          await fetch('/api/auth/logout', { method: 'POST' });
          window.location.href = '/';
        }}
      />
      <LibriAIChatWidget user={currentUser} onOpenLibrarianChat={() => setIsLibrarianChatOpen(true)} />
    </div>
  );
}
