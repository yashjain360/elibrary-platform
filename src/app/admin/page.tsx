'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  BookOpen,
  Users,
  FileSpreadsheet,
  PlusCircle,
  Download,
  Upload,
  Search,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Trash2,
  Edit,
  Newspaper,
  Award,
  Layers,
  ArrowRight,
  BookMarked,
} from 'lucide-react';
import { User, Book, BookLoan, BookRequisition, AuthorOfMonth, SchoolBulletin, LibraryStats } from '@/types';
import UtilityBar from '@/components/layout/UtilityBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TalkToLibrarianModal from '@/components/chat/TalkToLibrarianModal';
import ProfileModal from '@/components/layout/ProfileModal';
import LibriAIChatWidget from '@/components/ai/LibriAIChatWidget';
import WhatsAppFloatingButton from '@/components/ui/WhatsAppFloatingButton';
import MotionReveal from '@/components/ui/MotionReveal';

export default function AdminCommandCenterPage() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [stats, setStats] = useState<LibraryStats | null>(null);
  const [activeTab, setActiveTab] = useState<'circulation' | 'catalog' | 'users' | 'requisitions' | 'editorial'>('circulation');

  // Data
  const [books, setBooks] = useState<Book[]>([]);
  const [loans, setLoans] = useState<BookLoan[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [requisitions, setRequisitions] = useState<BookRequisition[]>([]);
  const [authors, setAuthors] = useState<AuthorOfMonth[]>([]);
  const [bulletins, setBulletins] = useState<SchoolBulletin[]>([]);

  // Forms State
  const [issueBookId, setIssueBookId] = useState('');
  const [issueUsername, setIssueUsername] = useState('');
  const [issueDays, setIssueDays] = useState(14);
  const [issueStatusMsg, setIssueStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // New Book Form
  const [newBookTitle, setNewBookTitle] = useState('');
  const [newBookAuthor, setNewBookAuthor] = useState('');
  const [newBookCategory, setNewBookCategory] = useState('library');
  const [newBookTag, setNewBookTag] = useState('Reference');
  const [newBookDesc, setNewBookDesc] = useState('');
  const [newBookLocation, setNewBookLocation] = useState('');
  const [newBookCopies, setNewBookCopies] = useState(5);
  const [newBookIsDigital, setNewBookIsDigital] = useState(false);
  const [newBookHref, setNewBookHref] = useState('');

  // Bulk User Upload
  const [uploadStatus, setUploadStatus] = useState('');
  const [uploading, setUploading] = useState(false);

  // Modals
  const [isLibrarianChatOpen, setIsLibrarianChatOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Requisitions Filter
  const [reqFilter, setReqFilter] = useState('');

  const loadAllData = () => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.user) setCurrentUser(data.user);
        if (data.stats) setStats(data.stats);
      });

    fetch('/api/books')
      .then((res) => res.json())
      .then((data) => setBooks(data.books || []));

    fetch('/api/circulation/loans')
      .then((res) => res.json())
      .then((data) => setLoans(data.loans || []));

    fetch('/api/users')
      .then((res) => res.json())
      .then((data) => setUsers(data.users || []));

    fetch('/api/requisitions')
      .then((res) => res.json())
      .then((data) => setRequisitions(data.requisitions || []));

    fetch('/api/editorial/authors')
      .then((res) => res.json())
      .then((data) => setAuthors(data.authors || []));

    fetch('/api/editorial/bulletins')
      .then((res) => res.json())
      .then((data) => setBulletins(data.bulletins || []));
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleIssueBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setIssueStatusMsg(null);

    try {
      const res = await fetch('/api/circulation/issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookId: issueBookId,
          username: issueUsername,
          days: issueDays,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setIssueStatusMsg({
          type: 'success',
          text: `Book successfully issued to ${data.loan.userName}! Due date: ${new Date(data.loan.dueDate).toLocaleDateString('en-IN')}`,
        });
        setIssueBookId('');
        setIssueUsername('');
        loadAllData();
      } else {
        setIssueStatusMsg({ type: 'error', text: data.error || 'Issue failed.' });
      }
    } catch (e) {
      setIssueStatusMsg({ type: 'error', text: 'Network error issuing book.' });
    }
  };

  const handleReturnBook = async (loanId: string) => {
    if (!confirm('Confirm return for this book?')) return;
    try {
      const res = await fetch('/api/circulation/return', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ loanId }),
      });
      const data = await res.json();
      if (data.success) {
        alert(`Book returned successfully! Late fine computed: ₹${data.fine || 0}`);
        loadAllData();
      }
    } catch (e) {
      alert('Return failed.');
    }
  };

  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newBookTitle,
          author: newBookAuthor,
          category: newBookCategory,
          tag: newBookTag,
          desc: newBookDesc,
          rackLocation: newBookLocation,
          totalCopies: newBookCopies,
          availableCopies: newBookCopies,
          isPhysical: !newBookIsDigital,
          isDigital: newBookIsDigital,
          href: newBookHref || undefined,
        }),
      });
      const data = await res.json();
      if (data.success) {
        alert('Book / Resource successfully cataloged!');
        setNewBookTitle('');
        setNewBookAuthor('');
        setNewBookDesc('');
        setNewBookLocation('');
        setNewBookHref('');
        loadAllData();
      }
    } catch (e) {
      alert('Failed to save book.');
    }
  };

  const handleUpdateReqStatus = async (id: string, status: 'Approved' | 'Procured' | 'Rejected') => {
    try {
      const res = await fetch('/api/requisitions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (data.success) {
        loadAllData();
      }
    } catch (e) {
      alert('Status update failed.');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadStatus('Parsing spreadsheet and updating records...');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/users/bulk-upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setUploadStatus(data.message);
        loadAllData();
      } else {
        setUploadStatus(`Upload failed: ${data.error}`);
      }
    } catch (e) {
      setUploadStatus('Upload failed due to network error.');
    } finally {
      setUploading(false);
    }
  };

  const filteredRequisitions = reqFilter
    ? requisitions.filter((r) => r.status.toLowerCase() === reqFilter.toLowerCase())
    : requisitions;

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
        onOpenRequisitionModal={() => {}}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Admin Header Banner */}
        <MotionReveal direction="up" delay={0.1}>
          <div className="rounded-3xl bg-gradient-to-r from-[#1E1B4B] via-[#2E1065] to-[#151412] text-white p-6 sm:p-8 shadow-2xl border-2 border-[#C9A227]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
            <div className="space-y-2 z-10">
              <div className="inline-flex items-center gap-1.5 bg-[#C9A227] text-stone-950 text-xs font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow">
                <ShieldCheck className="w-4 h-4" /> Head Librarian Command Center
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-sans tracking-tight">
                Mr. Tryambk Upadhyay (Super Admin)
              </h1>
              <p className="text-xs sm:text-sm text-stone-300">
                Sunbeam School Sarnath E-Library & Circulation OS • Full Administrative Privileges
              </p>
            </div>

            <div className="flex items-center gap-2.5 z-10 flex-wrap">
              <a
                href="/api/requisitions/export"
                className="flex items-center gap-1.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#C9A227] to-[#DDB83C] hover:from-[#DDB83C] hover:to-[#F0CF5C] text-stone-950 font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer transition-all hover:scale-102 gold-glow"
              >
                <Download className="w-4 h-4" /> Export Requisitions (Excel)
              </a>
            </div>
          </div>
        </MotionReveal>

        {/* Real-time KPI Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#151412] border border-[#C9A227]/30 shadow-sm text-center">
            <span className="block text-2xl font-black text-stone-900 dark:text-[#C9A227] font-mono">
              {stats?.totalBooks || books.length}
            </span>
            <span className="text-[10px] uppercase font-extrabold text-stone-500">Catalog Titles</span>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-[#151412] border border-[#C9A227]/30 shadow-sm text-center">
            <span className="block text-2xl font-black text-stone-900 dark:text-[#C9A227] font-mono">
              {loans.filter((l) => l.status === 'ACTIVE').length}
            </span>
            <span className="text-[10px] uppercase font-extrabold text-stone-500">Active Loans</span>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-[#151412] border border-[#C9A227]/30 shadow-sm text-center">
            <span className="block text-2xl font-black text-red-500 font-mono">
              {loans.filter((l) => l.status === 'OVERDUE' || (l.status === 'ACTIVE' && new Date(l.dueDate) < new Date())).length}
            </span>
            <span className="text-[10px] uppercase font-extrabold text-stone-500">Overdue Books</span>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-[#151412] border border-[#C9A227]/30 shadow-sm text-center">
            <span className="block text-2xl font-black text-stone-900 dark:text-[#C9A227] font-mono">
              {users.length}
            </span>
            <span className="text-[10px] uppercase font-extrabold text-stone-500">Registered Members</span>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-[#151412] border border-[#C9A227]/30 shadow-sm text-center">
            <span className="block text-2xl font-black text-stone-900 dark:text-[#C9A227] font-mono">
              {requisitions.length}
            </span>
            <span className="text-[10px] uppercase font-extrabold text-stone-500">Requisitions</span>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-[#151412] border border-[#C9A227]/30 shadow-sm text-center">
            <span className="block text-2xl font-black text-emerald-500 font-mono">
              {stats?.totalVisitors ? stats.totalVisitors.toLocaleString('en-IN') : '14,892'}
            </span>
            <span className="text-[10px] uppercase font-extrabold text-stone-500">Portal Visits</span>
          </div>
        </div>

        {/* Master Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-[#C9A227]/20 pb-3 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('circulation')}
            className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider cursor-pointer transition-all whitespace-nowrap ${
              activeTab === 'circulation'
                ? 'bg-gradient-to-r from-[#C9A227] to-[#DDB83C] text-stone-950 shadow'
                : 'bg-white dark:bg-[#151412] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800'
            }`}
          >
            ⚡ Circulation POS & Returns
          </button>
          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider cursor-pointer transition-all whitespace-nowrap ${
              activeTab === 'catalog'
                ? 'bg-gradient-to-r from-[#C9A227] to-[#DDB83C] text-stone-950 shadow'
                : 'bg-white dark:bg-[#151412] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800'
            }`}
          >
            📖 Catalog & Racks ({books.length})
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider cursor-pointer transition-all whitespace-nowrap ${
              activeTab === 'users'
                ? 'bg-gradient-to-r from-[#C9A227] to-[#DDB83C] text-stone-950 shadow'
                : 'bg-white dark:bg-[#151412] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800'
            }`}
          >
            👥 Users & Excel Import ({users.length})
          </button>
          <button
            onClick={() => setActiveTab('requisitions')}
            className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider cursor-pointer transition-all whitespace-nowrap ${
              activeTab === 'requisitions'
                ? 'bg-gradient-to-r from-[#C9A227] to-[#DDB83C] text-stone-950 shadow'
                : 'bg-white dark:bg-[#151412] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800'
            }`}
          >
            📋 Book Requisitions ({requisitions.length})
          </button>
          <button
            onClick={() => setActiveTab('editorial')}
            className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider cursor-pointer transition-all whitespace-nowrap ${
              activeTab === 'editorial'
                ? 'bg-gradient-to-r from-[#C9A227] to-[#DDB83C] text-stone-950 shadow'
                : 'bg-white dark:bg-[#151412] text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800'
            }`}
          >
            ✍️ Editorial & Bulletins
          </button>
        </div>

        {/* TAB 1: CIRCULATION DESK POS */}
        {activeTab === 'circulation' && (
          <div className="space-y-6">
            {/* Quick Issue Bar */}
            <div className="bg-white dark:bg-[#151412] p-6 sm:p-7 rounded-3xl border border-[#C9A227]/30 shadow-md">
              <h3 className="font-extrabold text-base font-sans tracking-tight text-stone-900 dark:text-white mb-3">
                Quick Issue Book (Desk POS Scanner)
              </h3>

              {issueStatusMsg && (
                <div
                  className={`p-3 rounded-xl mb-4 text-xs font-bold flex items-center gap-2 ${
                    issueStatusMsg.type === 'success'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {issueStatusMsg.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                  <span>{issueStatusMsg.text}</span>
                </div>
              )}

              <form onSubmit={handleIssueBook} className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="block font-bold mb-1">Select Physical Book</label>
                  <select
                    required
                    value={issueBookId}
                    onChange={(e) => setIssueBookId(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 font-bold text-stone-900 dark:text-white outline-none focus:border-[#C9A227]"
                  >
                    <option value="">-- Choose Book --</option>
                    {books
                      .filter((b) => b.isPhysical)
                      .map((b) => (
                        <option key={b.id} value={b.id} disabled={b.availableCopies <= 0}>
                          {b.title} ({b.availableCopies} available)
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold mb-1">Student / Staff ID</label>
                  <input
                    type="text"
                    required
                    value={issueUsername}
                    onChange={(e) => setIssueUsername(e.target.value)}
                    placeholder="e.g. student, 001"
                    className="w-full p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 font-bold text-stone-900 dark:text-white outline-none focus:border-[#C9A227]"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">Loan Period (Days)</label>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={issueDays}
                    onChange={(e) => setIssueDays(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 font-bold text-stone-900 dark:text-white outline-none focus:border-[#C9A227]"
                  />
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#C9A227] hover:bg-[#DDB83C] text-stone-950 font-black uppercase tracking-wider rounded-xl shadow cursor-pointer transition-all"
                  >
                    Issue Book & Generate Loan
                  </button>
                </div>
              </form>
            </div>

            {/* Active Loans Ledger */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base font-sans tracking-tight text-stone-900 dark:text-white">
                  Active Circulation Loans Ledger ({loans.length})
                </h3>
                <span className="sm:hidden text-[10px] text-[#C9A227] font-bold">Swipe ➔</span>
              </div>

              <div className="bg-white dark:bg-[#151412] rounded-2xl sm:rounded-3xl overflow-x-auto border border-[#C9A227]/30 shadow no-scrollbar" data-lenis-prevent>
                <table className="w-full min-w-[640px] text-left text-xs whitespace-nowrap">
                  <thead className="bg-stone-100 dark:bg-stone-900 text-stone-900 dark:text-[#C9A227] border-b border-stone-200 dark:border-stone-800 font-extrabold">
                    <tr>
                      <th className="p-3.5">Book Title</th>
                      <th className="p-3.5">Borrower</th>
                      <th className="p-3.5">Barcode</th>
                      <th className="p-3.5">Due Date</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                    {loans.map((loan) => {
                      const isOverdue = loan.status === 'OVERDUE' || (loan.status === 'ACTIVE' && new Date(loan.dueDate) < new Date());
                      return (
                        <tr key={loan.id} className="hover:bg-stone-50 dark:hover:bg-stone-900/60">
                          <td className="p-3.5 font-bold text-stone-900 dark:text-white">{loan.bookTitle}</td>
                          <td className="p-3.5">
                            <span className="font-bold">{loan.userName}</span>
                            <span className="block text-[10px] text-stone-500">ID: {loan.username} • {loan.userRole}</span>
                          </td>
                          <td className="p-3.5 font-mono">{loan.copyBarcode || 'BAR-001'}</td>
                          <td className="p-3.5">{new Date(loan.dueDate).toLocaleDateString('en-IN')}</td>
                          <td className="p-3.5">
                            {loan.status === 'RETURNED' ? (
                              <span className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 font-bold text-[10px]">
                                Returned
                              </span>
                            ) : isOverdue ? (
                              <span className="px-2 py-0.5 rounded bg-red-100 text-red-800 font-bold text-[10px]">
                                Overdue (₹{loan.fineAmount})
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                                Active
                              </span>
                            )}
                          </td>
                          <td className="p-3.5 text-right">
                            {loan.status !== 'RETURNED' && (
                              <button
                                onClick={() => handleReturnBook(loan.id)}
                                className="px-3 py-1 bg-[#C9A227] text-stone-950 font-black uppercase text-[10px] rounded-full cursor-pointer"
                              >
                                Return & Settle
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CATALOG & RACKS */}
        {activeTab === 'catalog' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-[#151412] p-6 rounded-3xl border border-[#C9A227]/30 shadow-md">
              <h3 className="font-extrabold text-base font-sans tracking-tight text-stone-900 dark:text-white mb-3">
                Catalog New Book or Digital Resource
              </h3>
              <form onSubmit={handleAddBook} className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block font-bold mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={newBookTitle}
                    onChange={(e) => setNewBookTitle(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Author / Source *</label>
                  <input
                    type="text"
                    required
                    value={newBookAuthor}
                    onChange={(e) => setNewBookAuthor(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Category</label>
                  <select
                    value={newBookCategory}
                    onChange={(e) => setNewBookCategory(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 font-bold"
                  >
                    <option value="library">Digital Library</option>
                    <option value="science">Science</option>
                    <option value="history">History / Biography</option>
                    <option value="fiction">Fiction & Literature</option>
                    <option value="kids">Kids Learning</option>
                    <option value="exam">Exam Corner</option>
                    <option value="periodicals">Periodicals / Magazines</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Shelf / Rack Location</label>
                  <input
                    type="text"
                    value={newBookLocation}
                    onChange={(e) => setNewBookLocation(e.target.value)}
                    placeholder="e.g. Rack 4, Shelf B"
                    className="w-full p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Total Copies</label>
                  <input
                    type="number"
                    min={1}
                    value={newBookCopies}
                    onChange={(e) => setNewBookCopies(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Resource URL (Optional)</label>
                  <input
                    type="url"
                    value={newBookHref}
                    onChange={(e) => setNewBookHref(e.target.value)}
                    placeholder="https://..."
                    className="w-full p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 font-bold"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block font-bold mb-1">Synopsis / Description</label>
                  <textarea
                    rows={2}
                    value={newBookDesc}
                    onChange={(e) => setNewBookDesc(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 font-bold"
                  />
                </div>
                <div className="sm:col-span-3">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#C9A227] text-stone-950 font-black uppercase text-xs rounded-full shadow cursor-pointer"
                  >
                    + Add to School Catalog
                  </button>
                </div>
              </form>
            </div>

            <div className="bg-white dark:bg-[#151412] rounded-2xl sm:rounded-3xl overflow-x-auto border border-[#C9A227]/30 shadow no-scrollbar" data-lenis-prevent>
              <table className="w-full min-w-[580px] text-left text-xs whitespace-nowrap">
                <thead className="bg-stone-100 dark:bg-stone-900 text-stone-900 dark:text-[#C9A227] border-b border-stone-200 dark:border-stone-800 font-extrabold">
                  <tr>
                    <th className="p-3.5">Title</th>
                    <th className="p-3.5">Author</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Location</th>
                    <th className="p-3.5">Copies</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {books.map((book) => (
                    <tr key={book.id} className="hover:bg-stone-50 dark:hover:bg-stone-900/60">
                      <td className="p-3.5 font-bold text-stone-900 dark:text-white">{book.title}</td>
                      <td className="p-3.5 text-stone-600 dark:text-stone-300">{book.author}</td>
                      <td className="p-3.5">
                        <span className="px-2 py-0.5 rounded-full bg-[#C9A227]/20 text-[#C9A227] font-bold text-[10px]">
                          {book.tag}
                        </span>
                      </td>
                      <td className="p-3.5">{book.rackLocation || 'Digital Web'}</td>
                      <td className="p-3.5 font-mono font-bold">
                        {book.availableCopies} / {book.totalCopies}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: USERS */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-[#151412] p-6 rounded-3xl border border-[#C9A227]/30 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-extrabold text-base font-sans tracking-tight text-stone-900 dark:text-white">
                  Bulk User & Student Registry Import
                </h3>
                <p className="text-xs text-stone-500">
                  Upload an Excel (.xlsx, .xls) spreadsheet containing Name, Registration ID, Role, Class, Section, Email.
                </p>
                {uploadStatus && (
                  <p className="text-xs font-bold text-emerald-500 mt-2">{uploadStatus}</p>
                )}
              </div>

              <label className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#C9A227] hover:bg-[#DDB83C] text-stone-950 font-black text-xs uppercase tracking-wider cursor-pointer shadow">
                <Upload className="w-4 h-4" />
                <span>{uploading ? 'Processing...' : 'Upload Excel Sheet'}</span>
                <input
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="bg-white dark:bg-[#151412] rounded-2xl sm:rounded-3xl overflow-x-auto border border-[#C9A227]/30 shadow no-scrollbar" data-lenis-prevent>
              <table className="w-full min-w-[620px] text-left text-xs whitespace-nowrap">
                <thead className="bg-stone-100 dark:bg-stone-900 text-stone-900 dark:text-[#C9A227] border-b border-stone-200 dark:border-stone-800 font-extrabold">
                  <tr>
                    <th className="p-3.5">Name</th>
                    <th className="p-3.5">Registration ID</th>
                    <th className="p-3.5">Role</th>
                    <th className="p-3.5">Class / Subject</th>
                    <th className="p-3.5">Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-stone-50 dark:hover:bg-stone-900/60">
                      <td className="p-3.5 font-bold text-stone-900 dark:text-white">{u.name}</td>
                      <td className="p-3.5 font-mono">{u.username}</td>
                      <td className="p-3.5">
                        <span className="px-2 py-0.5 rounded-full bg-[#C9A227]/20 text-[#C9A227] font-bold text-[10px]">
                          {u.roleLabel}
                        </span>
                      </td>
                      <td className="p-3.5">
                        {u.className ? `Class ${u.className} ${u.section || ''}` : u.subject || '—'}
                      </td>
                      <td className="p-3.5 text-stone-500">{u.email || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: REQUISITIONS */}
        {activeTab === 'requisitions' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <h3 className="font-extrabold text-lg font-sans tracking-tight text-stone-900 dark:text-white">
                Book Requisitions Pipeline ({filteredRequisitions.length})
              </h3>

              <div className="flex items-center gap-2">
                <select
                  value={reqFilter}
                  onChange={(e) => setReqFilter(e.target.value)}
                  className="p-2 rounded-xl text-xs border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 font-bold"
                >
                  <option value="">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Procured">Procured</option>
                  <option value="Rejected">Rejected</option>
                </select>

                <a
                  href="/api/requisitions/export"
                  className="px-4 py-2 bg-[#C9A227] text-stone-950 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow"
                >
                  <Download className="w-3.5 h-3.5" /> Export Excel
                </a>
              </div>
            </div>

            <div className="bg-white dark:bg-[#151412] rounded-2xl sm:rounded-3xl overflow-x-auto border border-[#C9A227]/30 shadow no-scrollbar" data-lenis-prevent>
              <table className="w-full min-w-[660px] text-left text-xs whitespace-nowrap">
                <thead className="bg-stone-100 dark:bg-stone-900 text-stone-900 dark:text-[#C9A227] border-b border-stone-200 dark:border-stone-800 font-extrabold">
                  <tr>
                    <th className="p-3.5">Book Title</th>
                    <th className="p-3.5">Author & Publication</th>
                    <th className="p-3.5">Requester</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Update Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {filteredRequisitions.map((req) => (
                    <tr key={req.id} className="hover:bg-stone-50 dark:hover:bg-stone-900/60">
                      <td className="p-3.5">
                        <strong className="block text-stone-900 dark:text-white font-bold">{req.title}</strong>
                        {req.note && <span className="text-[11px] text-stone-500 italic block">{req.note}</span>}
                      </td>
                      <td className="p-3.5">
                        <span>{req.author}</span>
                        <span className="block text-[11px] text-stone-400">{req.publication}</span>
                      </td>
                      <td className="p-3.5">
                        <span className="font-bold">{req.requester.name}</span>
                        <span className="block text-[10px] text-stone-400">
                          {req.requester.roleLabel} • ID: {req.requester.username}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                            req.status === 'Procured'
                              ? 'bg-emerald-100 text-emerald-800'
                              : req.status === 'Approved'
                              ? 'bg-blue-100 text-blue-800'
                              : req.status === 'Rejected'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {req.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-right space-x-1">
                        <button
                          onClick={() => handleUpdateReqStatus(req.id, 'Approved')}
                          className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10px]"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleUpdateReqStatus(req.id, 'Procured')}
                          className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px]"
                        >
                          Procured
                        </button>
                        <button
                          onClick={() => handleUpdateReqStatus(req.id, 'Rejected')}
                          className="px-2.5 py-1 rounded bg-red-600 hover:bg-red-500 text-white font-bold text-[10px]"
                        >
                          Reject
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: EDITORIAL */}
        {activeTab === 'editorial' && (
          <div className="space-y-6">
            <h3 className="font-extrabold text-lg font-sans tracking-tight text-stone-900 dark:text-white">
              Editorial Curation Suite (Authors & Bulletins)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {authors.map((a) => (
                <div key={a.id} className="p-5 bg-white dark:bg-[#151412] rounded-2xl border border-[#C9A227]/30 shadow">
                  <span className="text-xs font-black uppercase bg-[#C9A227] text-stone-950 px-2.5 py-0.5 rounded-full">
                    Classes {a.group}
                  </span>
                  <h4 className="font-bold text-base text-stone-900 dark:text-white mt-2">{a.name}</h4>
                  <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-3 mt-1">{a.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />

      {/* Modals */}
      <TalkToLibrarianModal
        isOpen={isLibrarianChatOpen}
        onClose={() => setIsLibrarianChatOpen(false)}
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
