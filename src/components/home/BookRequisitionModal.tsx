'use client';

import React, { useState } from 'react';
import { X, BookmarkPlus, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { User } from '@/types';

interface BookRequisitionModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  onOpenLogin: () => void;
}

export default function BookRequisitionModal({
  isOpen,
  onClose,
  currentUser,
  onOpenLogin,
}: BookRequisitionModalProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publication, setPublication] = useState('');
  const [url, setUrl] = useState('');
  const [note, setNote] = useState('');
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    setLoading(true);
    setStatusMsg(null);

    try {
      const res = await fetch('/api/requisitions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          author,
          publication,
          url,
          note,
          requester: {
            username: currentUser.username,
            name: currentUser.name,
            role: currentUser.role,
            roleLabel: currentUser.roleLabel,
            className: currentUser.className,
            section: currentUser.section,
            subject: currentUser.subject,
            email: currentUser.email,
            mobile: currentUser.mobile,
          },
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatusMsg({
          type: 'success',
          text: 'Book requisition submitted successfully! The Head Librarian will review it for the procurement list.',
        });
        setTitle('');
        setAuthor('');
        setPublication('');
        setUrl('');
        setNote('');
      } else {
        setStatusMsg({ type: 'error', text: data.error || 'Submission failed.' });
      }
    } catch (e) {
      setStatusMsg({ type: 'error', text: 'Network error submitting requisition.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#F6F1E4] dark:bg-[#0D1526] text-stone-900 dark:text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-purple-900/20 dark:border-amber-500/30">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-purple-900/10 dark:bg-white/10 hover:bg-purple-900/20 flex items-center justify-center text-purple-900 dark:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center font-bold">
            <BookmarkPlus className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-xl font-sans tracking-tight text-purple-950 dark:text-white">
              Book Requisition Request
            </h3>
            <p className="text-xs text-stone-500 dark:text-purple-300">
              Request new books, reference materials, or journals for library procurement
            </p>
          </div>
        </div>

        {!currentUser ? (
          <div className="text-center py-8 space-y-4">
            <p className="text-xs text-stone-600 dark:text-stone-300">
              You must be logged in with your Student or Employee ID to submit an official library book requisition.
            </p>
            <button
              onClick={() => {
                onClose();
                onOpenLogin();
              }}
              className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 font-extrabold text-xs text-stone-950 rounded-full shadow"
            >
              Open Login Portal
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {statusMsg && (
              <div
                className={`p-3 rounded-xl flex items-center gap-2 font-bold ${
                  statusMsg.type === 'success'
                    ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                    : 'bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300'
                }`}
              >
                {statusMsg.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                <span>{statusMsg.text}</span>
              </div>
            )}

            <div>
              <label className="block font-bold text-stone-700 dark:text-purple-200 uppercase tracking-wider mb-1">
                Book Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Atomic Habits / Feynman Lectures on Physics"
                className="w-full p-2.5 rounded-xl border border-purple-900/20 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white outline-none focus:border-purple-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 dark:text-purple-200 uppercase tracking-wider mb-1">
                  Author *
                </label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. James Clear"
                  className="w-full p-2.5 rounded-xl border border-purple-900/20 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white outline-none focus:border-purple-600"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 dark:text-purple-200 uppercase tracking-wider mb-1">
                  Publication / Publisher *
                </label>
                <input
                  type="text"
                  required
                  value={publication}
                  onChange={(e) => setPublication(e.target.value)}
                  placeholder="e.g. Penguin / Pearson / NCERT"
                  className="w-full p-2.5 rounded-xl border border-purple-900/20 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white outline-none focus:border-purple-600"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-stone-700 dark:text-purple-200 uppercase tracking-wider mb-1">
                Reference Link / Amazon URL (Optional)
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://..."
                className="w-full p-2.5 rounded-xl border border-purple-900/20 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white outline-none focus:border-purple-600"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 dark:text-purple-200 uppercase tracking-wider mb-1">
                Requisition Note / Academic Purpose
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Why is this book requested (e.g. for Class 10 Chemistry project / Olympiad prep)?"
                className="w-full p-2.5 rounded-xl border border-purple-900/20 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-900 dark:text-white outline-none focus:border-purple-600"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-purple-800 to-indigo-900 hover:from-purple-700 hover:to-indigo-800 text-white font-extrabold rounded-full shadow cursor-pointer transition-all disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Requisition to Librarian'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
