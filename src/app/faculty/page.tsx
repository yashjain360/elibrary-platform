'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Briefcase,
  Sparkles,
  BookMarked,
  Newspaper,
  Calendar,
  Clock,
  PlusCircle,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Search,
} from 'lucide-react';
import { User, BookLoan, Book, BookRequisition } from '@/types';
import UtilityBar from '@/components/layout/UtilityBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DigitalReaderModal from '@/components/reader/DigitalReaderModal';
import TalkToLibrarianModal from '@/components/chat/TalkToLibrarianModal';
import BookRequisitionModal from '@/components/home/BookRequisitionModal';
import ProfileModal from '@/components/layout/ProfileModal';
import LibriAIChatWidget from '@/components/ai/LibriAIChatWidget';

export default function FacultyDashboardPage() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loans, setLoans] = useState<BookLoan[]>([]);
  const [facultyRequisitions, setFacultyRequisitions] = useState<BookRequisition[]>([]);
  const [periodicals, setPeriodicals] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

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
          // Fetch loans
          fetch(`/api/circulation/loans?username=${data.user.username}`)
            .then((res) => res.json())
            .then((lData) => {
              if (lData.loans) setLoans(lData.loans);
            });

          // Fetch requisitions
          fetch(`/api/requisitions?username=${data.user.username}`)
            .then((res) => res.json())
            .then((rData) => {
              if (rData.requisitions) setFacultyRequisitions(rData.requisitions);
            });
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));

    // Fetch periodicals
    fetch('/api/books?category=periodicals')
      .then((res) => res.json())
      .then((bData) => {
        if (bData.books) setPeriodicals(bData.books);
      });
  }, []);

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
        {/* Faculty Welcome Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-emerald-900 via-teal-900 to-cyan-950 text-white p-6 sm:p-8 shadow-xl border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2 z-10">
            <div className="inline-flex items-center gap-1.5 bg-amber-400 text-stone-950 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full">
              <Briefcase className="w-3.5 h-3.5" /> Faculty & Academic Research Suite
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-serif">
              {currentUser?.name || 'Dr. Ramesh Chandra'}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-200">
              Department of {currentUser?.subject || 'Science & Technology'} • 10-Book Extended Loan Privilege
            </p>
          </div>

          <div className="flex items-center gap-3 z-10 flex-wrap">
            <button
              onClick={() => setIsRequisitionOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs uppercase tracking-wider shadow cursor-pointer transition-all"
            >
              <PlusCircle className="w-4 h-4" /> Priority Book Requisition
            </button>
          </div>
        </div>

        {/* Section 1: Active Faculty Loans */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-lg font-serif text-purple-950 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-600" /> Active Loans & Classroom Reserve Bundles ({loans.length}/10)
            </h3>
            <span className="text-xs text-stone-500">30-Day Extended Loan Period</span>
          </div>

          {loans.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-purple-900/10 text-center text-xs text-stone-500">
              No active faculty loans. You can checkout up to 10 volumes for classroom assignments.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {loans.map((loan) => (
                <div
                  key={loan.id}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-purple-900/15 dark:border-amber-500/20 shadow flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-[10px] font-bold text-stone-500 uppercase">Barcode: {loan.copyBarcode}</span>
                    <h4 className="font-extrabold text-base text-purple-950 dark:text-white">{loan.bookTitle}</h4>
                    <p className="text-xs text-amber-700 dark:text-amber-400 font-semibold">{loan.bookAuthor}</p>
                    <p className="text-[11px] text-stone-500">Due Date: {new Date(loan.dueDate).toLocaleDateString('en-IN')}</p>
                  </div>
                  <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-extrabold text-xs rounded-full">
                    Active Loan
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section 2: Teacher Periodicals & Pedagogical Journals */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-lg font-serif text-purple-950 dark:text-white flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-pink-600" /> Pedagogical Journals & Teacher Magazines
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {periodicals.map((mag) => (
              <div
                key={mag.id}
                className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-purple-900/15 shadow-md flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] bg-purple-100 text-purple-900 font-extrabold px-2.5 py-0.5 rounded-full uppercase">
                    {mag.tag}
                  </span>
                  <h4 className="font-extrabold text-base text-purple-950 dark:text-white mt-2 mb-1">{mag.title}</h4>
                  <p className="text-xs text-amber-700 dark:text-amber-400 font-bold mb-2">{mag.author}</p>
                  <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-3 mb-4">{mag.desc}</p>
                </div>

                <a
                  href={mag.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-2 bg-purple-900 hover:bg-purple-800 text-white font-bold text-xs rounded-full flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Access Journal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Departmental Requisitions Queue */}
        <div className="space-y-4">
          <h3 className="font-extrabold text-lg font-serif text-purple-950 dark:text-white flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-amber-500" /> Your Submitted Departmental Requisitions ({facultyRequisitions.length})
          </h3>

          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-purple-900/15 shadow">
            <table className="w-full text-left text-xs">
              <thead className="bg-purple-50 dark:bg-slate-800 text-purple-950 dark:text-amber-400 border-b border-purple-100 font-extrabold">
                <tr>
                  <th className="p-3.5">Title</th>
                  <th className="p-3.5">Author</th>
                  <th className="p-3.5">Publication</th>
                  <th className="p-3.5">Requested Date</th>
                  <th className="p-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-900/10 dark:divide-slate-800">
                {facultyRequisitions.map((req) => (
                  <tr key={req.id} className="hover:bg-purple-50/50 dark:hover:bg-slate-800/50">
                    <td className="p-3.5 font-bold text-purple-950 dark:text-white">{req.title}</td>
                    <td className="p-3.5 text-stone-600 dark:text-stone-300">{req.author}</td>
                    <td className="p-3.5">{req.publication}</td>
                    <td className="p-3.5">{new Date(req.requestedAt).toLocaleDateString('en-IN')}</td>
                    <td className="p-3.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                          req.status === 'Procured'
                            ? 'bg-emerald-100 text-emerald-800'
                            : req.status === 'Approved'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {req.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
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
