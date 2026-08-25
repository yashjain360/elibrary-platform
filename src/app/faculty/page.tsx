'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Briefcase,
  Sparkles,
  Newspaper,
  PlusCircle,
  FileSpreadsheet,
  ExternalLink,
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
import WhatsAppFloatingButton from '@/components/ui/WhatsAppFloatingButton';
import MotionReveal from '@/components/ui/MotionReveal';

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
          fetch(`/api/circulation/loans?username=${data.user.username}`)
            .then((res) => res.json())
            .then((lData) => {
              if (lData.loans) setLoans(lData.loans);
            });

          fetch(`/api/requisitions?username=${data.user.username}`)
            .then((res) => res.json())
            .then((rData) => {
              if (rData.requisitions) setFacultyRequisitions(rData.requisitions);
            });
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));

    fetch('/api/books?category=periodicals')
      .then((res) => res.json())
      .then((bData) => {
        if (bData.books) setPeriodicals(bData.books);
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#0C0B0A] text-stone-900 dark:text-[#F8F6F2] flex flex-col font-sans transition-colors duration-300">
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

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Faculty Welcome Banner */}
        <MotionReveal direction="up" delay={0.1}>
          <div className="rounded-3xl bg-gradient-to-r from-[#1E1B4B] via-[#2E1065] to-[#151412] text-white p-6 sm:p-8 shadow-2xl border-2 border-[#C9A227]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
            <div className="space-y-2 z-10">
              <div className="inline-flex items-center gap-1.5 bg-[#C9A227] text-stone-950 text-xs font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow">
                <Briefcase className="w-3.5 h-3.5" /> Faculty & Academic Research Suite
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-sans tracking-tight">
                {currentUser?.name || 'Dr. Ramesh Chandra'}
              </h1>
              <p className="text-xs sm:text-sm text-stone-300">
                Department of {currentUser?.subject || 'Science & Technology'} • 10-Book Extended Loan Privilege
              </p>
            </div>

            <div className="flex items-center gap-3 z-10 flex-wrap">
              <button
                onClick={() => setIsRequisitionOpen(true)}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#C9A227] to-[#DDB83C] hover:from-[#DDB83C] hover:to-[#F0CF5C] text-stone-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer transition-all hover:scale-102 gold-glow"
              >
                <PlusCircle className="w-4 h-4" /> Priority Book Requisition
              </button>
            </div>
          </div>
        </MotionReveal>

        {/* Section 1: Active Faculty Loans */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-lg font-sans tracking-tight text-stone-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#C9A227]" /> Active Loans & Classroom Reserves ({loans.length}/10)
            </h3>
            <span className="text-xs text-stone-500">30-Day Extended Loan Period</span>
          </div>

          {loans.length === 0 ? (
            <div className="bg-white dark:bg-[#151412] p-6 rounded-3xl border border-[#C9A227]/30 text-center text-xs text-stone-500">
              No active faculty loans. You can checkout up to 10 volumes for classroom assignments.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {loans.map((loan) => (
                <div
                  key={loan.id}
                  className="p-5 rounded-2xl bg-white dark:bg-[#151412] border border-[#C9A227]/30 shadow flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-[10px] font-bold text-stone-500 uppercase">Barcode: {loan.copyBarcode}</span>
                    <h4 className="font-extrabold text-base text-stone-900 dark:text-white">{loan.bookTitle}</h4>
                    <p className="text-xs text-[#C9A227] font-semibold">{loan.bookAuthor}</p>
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

          <div className="bg-white dark:bg-[#151412] rounded-3xl overflow-hidden border border-[#C9A227]/30 shadow">
            <table className="w-full text-left text-xs">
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
          window.location.href = '/';
        }}
      />
      <LibriAIChatWidget user={currentUser} onOpenLibrarianChat={() => setIsLibrarianChatOpen(true)} />
      <WhatsAppFloatingButton />
    </div>
  );
}
