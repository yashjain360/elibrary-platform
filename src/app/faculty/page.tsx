'use client';

import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Calendar,
  Sparkles,
  ExternalLink,
  PlusCircle,
  FileSpreadsheet,
  Newspaper,
  CheckCircle2,
  Clock,
  Briefcase,
} from 'lucide-react';
import { User, BookLoan, BookRequisition, Book } from '@/types';
import UtilityBar from '@/components/layout/UtilityBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DigitalReaderModal from '@/components/reader/DigitalReaderModal';
import TalkToLibrarianModal from '@/components/chat/TalkToLibrarianModal';
import BookRequisitionModal from '@/components/home/BookRequisitionModal';
import ProfileModal from '@/components/layout/ProfileModal';
import LibriAIChatWidget from '@/components/ai/LibriAIChatWidget';
import WhatsAppFloatingButton from '@/components/ui/WhatsAppFloatingButton';
import MotionReveal from '@/components/ui/MotionReveal';

export default function FacultyDashboardPage() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loans, setLoans] = useState<BookLoan[]>([]);
  const [facultyRequisitions, setFacultyRequisitions] = useState<BookRequisition[]>([]);
  const [periodicals, setPeriodicals] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  // Modals
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isReaderOpen, setIsReaderOpen] = useState(false);
  const [isLibrarianChatOpen, setIsLibrarianChatOpen] = useState(false);
  const [isRequisitionOpen, setIsRequisitionOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    async function loadFacultyData() {
      try {
        const [meRes, loansRes, reqRes, booksRes] = await Promise.all([
          fetch('/api/auth/me'),
          fetch('/api/circulation/loans?userId=user-employee-1'),
          fetch('/api/requisitions'),
          fetch('/api/books?category=Journals%20%26%20Magazines'),
        ]);

        const meData = await meRes.json();
        const loansData = await loansRes.json();
        const reqData = await reqRes.json();
        const booksData = await booksRes.json();

        if (meData.user) setCurrentUser(meData.user);
        if (loansData.loans) setLoans(loansData.loans);
        if (reqData.requisitions) {
          setFacultyRequisitions(reqData.requisitions);
        }
        if (booksData.books) setPeriodicals(booksData.books);
      } catch (err) {
        console.error('Error fetching faculty desk data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadFacultyData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] dark:bg-[#0C0B0A] text-stone-900 dark:text-white selection:bg-[#C9A227] selection:text-stone-950 font-sans">
      <UtilityBar
        user={currentUser}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenLogin={() => {}}
        onLogout={async () => {
          await fetch('/api/auth/logout', { method: 'POST' });
          window.location.href = '/login';
        }}
      />

      <Navbar
        user={currentUser}
        onOpenLibrarianChat={() => setIsLibrarianChatOpen(true)}
        onOpenRequisitionModal={() => setIsRequisitionOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Header Title Banner */}
        <div className="bg-gradient-to-r from-[#1E1B4B] via-[#0C0B0A] to-[#1E1B4B] rounded-3xl p-6 sm:p-8 text-white border-2 border-[#C9A227]/30 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest bg-[#C9A227]/20 text-[#C9A227] px-3 py-1 rounded-full border border-[#C9A227]/40">
              Departmental Knowledge & Research Suite
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-sans tracking-tight mt-2.5 mb-1 text-white">
              Faculty & Employee Workspace
            </h1>
            <p className="text-xs sm:text-sm text-stone-300">
              Welcome, {currentUser ? currentUser.name : 'Faculty Member'} • Extended borrowing quota: 10 books / 30 days.
            </p>
          </div>

          <button
            onClick={() => setIsRequisitionOpen(true)}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#C9A227] to-[#DDB83C] text-stone-950 font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all cursor-pointer shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Submit Book Requisition</span>
          </button>
        </div>

        {/* Section 1: Active Faculty Checkouts */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-lg font-sans tracking-tight text-stone-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#C9A227]" /> Active Faculty Borrows ({loans.length} / 10 limit)
            </h3>
          </div>

          {loans.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-[#151412] rounded-3xl border border-[#C9A227]/20">
              <p className="text-xs text-stone-500">No active physical loans under your faculty ID.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {loans.map((loan) => (
                <div
                  key={loan.id}
                  className="p-5 rounded-3xl bg-white dark:bg-[#151412] border border-[#C9A227]/30 shadow-md flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-mono text-stone-400">Barcode: {loan.copyBarcode || 'SNB-BC-001'}</span>
                    <h4 className="font-extrabold text-base text-stone-900 dark:text-white mt-1 mb-1">{loan.bookTitle}</h4>
                    <p className="text-xs text-stone-500 mb-3">{loan.bookAuthor}</p>

                    <div className="flex items-center gap-1.5 text-xs text-stone-600 dark:text-stone-300">
                      <Calendar className="w-3.5 h-3.5 text-[#C9A227]" />
                      <span>Due: <strong>{new Date(loan.dueDate).toLocaleDateString('en-IN')}</strong></span>
                    </div>
                  </div>

                  <span className="mt-4 inline-block text-center py-1.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded-full font-bold text-xs">
                    Active Loan
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section 2: Teacher Periodicals */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-lg font-sans tracking-tight text-stone-900 dark:text-white flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-[#C9A227]" /> Pedagogical Journals & Teacher Magazines
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {periodicals.map((mag) => (
              <div
                key={mag.id}
                className="p-5 rounded-3xl bg-white dark:bg-[#151412] border border-[#C9A227]/30 shadow-md flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] bg-[#C9A227]/20 text-[#C9A227] font-black px-2.5 py-0.5 rounded-full uppercase border border-[#C9A227]/30">
                    {mag.tag}
                  </span>
                  <h4 className="font-extrabold text-base text-stone-900 dark:text-white mt-2 mb-1">{mag.title}</h4>
                  <p className="text-xs text-[#C9A227] font-bold mb-2">{mag.author}</p>
                  <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-3 mb-4">{mag.desc}</p>
                </div>

                <a
                  href={mag.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-2.5 bg-[#1E1B4B] dark:bg-stone-900 hover:bg-[#C9A227] dark:hover:bg-[#C9A227] text-[#C9A227] hover:text-stone-950 border border-[#C9A227]/40 font-black text-xs uppercase tracking-wider rounded-full flex items-center justify-center gap-1.5 transition-colors"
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
          <h3 className="font-extrabold text-lg font-sans tracking-tight text-stone-900 dark:text-white flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-[#C9A227]" /> Your Submitted Departmental Requisitions ({facultyRequisitions.length})
          </h3>

          <div className="space-y-2">
            <div className="sm:hidden flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400 font-semibold px-1">
              <span>📋 {facultyRequisitions.length} Requisitions</span>
              <span className="text-[#C9A227]">Swipe horizontally ➔</span>
            </div>

            <div className="bg-white dark:bg-[#151412] rounded-2xl sm:rounded-3xl overflow-x-auto border border-[#C9A227]/30 shadow no-scrollbar" data-lenis-prevent>
              <table className="w-full min-w-[580px] text-left text-xs whitespace-nowrap">
                <thead className="bg-stone-100 dark:bg-stone-900 text-stone-900 dark:text-[#C9A227] border-b border-stone-200 dark:border-stone-800 font-extrabold">
                  <tr>
                    <th className="p-3.5">Title</th>
                    <th className="p-3.5">Author</th>
                    <th className="p-3.5">Publication</th>
                    <th className="p-3.5">Requested Date</th>
                    <th className="p-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {facultyRequisitions.map((req) => (
                    <tr key={req.id} className="hover:bg-stone-50 dark:hover:bg-stone-900/60">
                      <td className="p-3.5 font-bold text-stone-900 dark:text-white">{req.title}</td>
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
        </div>
      </main>

      <Footer />

      {/* Modals */}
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
          window.location.href = '/login';
        }}
      />
      <LibriAIChatWidget user={currentUser} onOpenLibrarianChat={() => setIsLibrarianChatOpen(true)} />
      <WhatsAppFloatingButton />
    </div>
  );
}
