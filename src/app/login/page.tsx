'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  BookOpen,
  Lock,
  User as UserIcon,
  Sparkles,
  ArrowLeft,
  KeyRound,
  Mail,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { Role } from '@/types';

export default function LoginPage() {
  const router = useRouter();
  const [activeRole, setActiveRole] = useState<Role>('student');
  const [username, setUsername] = useState('student');
  const [password, setPassword] = useState('sunbeam@student');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Forgot password states (3 steps)
  const [forgotStep, setForgotStep] = useState<0 | 1 | 2 | 3>(0);
  const [fpUsername, setFpUsername] = useState('');
  const [fpEmail, setFpEmail] = useState('');
  const [fpOtp, setFpOtp] = useState('');
  const [fpNewPass, setFpNewPass] = useState('');
  const [fpDemoOtpNote, setFpDemoOtpNote] = useState('');
  const [fpSuccessMsg, setFpSuccessMsg] = useState('');

  // Quick fill helper for demo login
  const handleQuickFill = (role: Role, u: string, p: string) => {
    setActiveRole(role);
    setUsername(u);
    setPassword(p);
    setErrorMsg('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, role: activeRole }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        if (data.user.role === 'admin') router.push('/admin');
        else if (data.user.role === 'teacher') router.push('/faculty');
        else router.push('/student');
      } else {
        setErrorMsg(data.error || 'Authentication failed. Please check credentials.');
      }
    } catch (e: any) {
      setErrorMsg('Network error logging in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Step 1: Request OTP
  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'request-otp', username: fpUsername, email: fpEmail }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFpDemoOtpNote(`OTP sent! (Demo OTP: ${data.demoOtp})`);
        setForgotStep(2);
      } else {
        setErrorMsg(data.error || 'User not found with provided ID and email.');
      }
    } catch (e) {
      setErrorMsg('Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  // Step 2 & 3: Verify and Reset Password
  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify-and-reset',
          username: fpUsername,
          otp: fpOtp,
          newPassword: fpNewPass,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFpSuccessMsg('Your password has been reset successfully! Please log in.');
        setForgotStep(0);
        setUsername(fpUsername);
        setPassword(fpNewPass);
      } else {
        setErrorMsg(data.error || 'Incorrect OTP code.');
      }
    } catch (e) {
      setErrorMsg('Failed to reset password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#4C1D95] via-[#6D28D9] to-[#7C3AED] flex items-center justify-center p-4 text-stone-900">
      {/* Background glow */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md bg-[#F6F1E4] dark:bg-[#0D1526] rounded-3xl p-8 shadow-2xl border-2 border-amber-400/40 text-stone-900 dark:text-white">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-900 dark:text-amber-400 hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Main Portal
        </Link>

        {/* Header Badge */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-800 to-amber-500 flex items-center justify-center text-white mx-auto shadow-md border-2 border-amber-400 mb-3">
            <BookOpen className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-black font-serif text-purple-950 dark:text-white">
            {forgotStep === 0 ? 'LibriSphere OS Login' : 'Password Recovery'}
          </h2>
          <p className="text-xs text-amber-700 dark:text-amber-400 font-bold uppercase tracking-wider mt-0.5">
            Sunbeam School, Sarnath
          </p>
        </div>

        {fpSuccessMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{fpSuccessMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300 text-xs font-bold flex items-center gap-2 animate-shake">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* STEP 0: STANDARD LOGIN */}
        {forgotStep === 0 && (
          <div>
            {/* Role Switcher Tabs */}
            <div className="flex bg-purple-900/10 dark:bg-slate-800 p-1 rounded-full mb-6 text-xs font-bold">
              <button
                type="button"
                onClick={() => handleQuickFill('student', 'student', 'sunbeam@student')}
                className={`flex-1 py-2 rounded-full cursor-pointer transition-all ${
                  activeRole === 'student'
                    ? 'bg-purple-900 text-white shadow'
                    : 'text-stone-600 dark:text-purple-200 hover:text-purple-900'
                }`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('teacher', '001', '111')}
                className={`flex-1 py-2 rounded-full cursor-pointer transition-all ${
                  activeRole === 'teacher'
                    ? 'bg-purple-900 text-white shadow'
                    : 'text-stone-600 dark:text-purple-200 hover:text-purple-900'
                }`}
              >
                Employee
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('admin', '111', 'Sunbeam@111')}
                className={`flex-1 py-2 rounded-full cursor-pointer transition-all ${
                  activeRole === 'admin'
                    ? 'bg-purple-900 text-white shadow'
                    : 'text-stone-600 dark:text-purple-200 hover:text-purple-900'
                }`}
              >
                Admin
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-xs">
              <div>
                <label className="block font-extrabold uppercase tracking-wider text-stone-700 dark:text-purple-200 mb-1">
                  Registration No. / Username / ID
                </label>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-3 rounded-xl border border-purple-900/20 dark:border-slate-700">
                  <UserIcon className="w-4 h-4 text-purple-900 dark:text-amber-400" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. 001, 111, student, teacher"
                    className="w-full bg-transparent outline-none font-bold text-stone-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-extrabold uppercase tracking-wider text-stone-700 dark:text-purple-200 mb-1">
                  Password
                </label>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-3 rounded-xl border border-purple-900/20 dark:border-slate-700">
                  <Lock className="w-4 h-4 text-purple-900 dark:text-amber-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full bg-transparent outline-none font-bold text-stone-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] pt-1">
                <span className="text-stone-500 dark:text-purple-300">Need credentials? Ask Librarian</span>
                <button
                  type="button"
                  onClick={() => {
                    setForgotStep(1);
                    setErrorMsg('');
                  }}
                  className="font-extrabold text-purple-900 dark:text-amber-400 hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-black text-sm uppercase tracking-wider rounded-full shadow-lg cursor-pointer transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
              </button>
            </form>

            {/* Quick Demo Credentials Helper */}
            <div className="mt-6 pt-4 border-t border-purple-900/10 dark:border-slate-800 text-[11px] space-y-1.5 bg-purple-50/50 dark:bg-slate-900/60 p-3 rounded-xl">
              <p className="font-extrabold uppercase tracking-wider text-purple-900 dark:text-amber-400">
                ⚡ Demo Instant Logins:
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => handleQuickFill('teacher', '001', '111')}
                  className="px-2 py-1 bg-white dark:bg-slate-800 border border-purple-200 rounded font-semibold text-purple-950 dark:text-white hover:bg-purple-100"
                >
                  Employee: <span className="font-mono text-purple-700">001 / 111</span>
                </button>
                <button
                  onClick={() => handleQuickFill('admin', '111', 'Sunbeam@111')}
                  className="px-2 py-1 bg-white dark:bg-slate-800 border border-purple-200 rounded font-semibold text-purple-950 dark:text-white hover:bg-purple-100"
                >
                  Admin: <span className="font-mono text-purple-700">111 / Sunbeam@111</span>
                </button>
                <button
                  onClick={() => handleQuickFill('student', 'student', 'sunbeam@student')}
                  className="px-2 py-1 bg-white dark:bg-slate-800 border border-purple-200 rounded font-semibold text-purple-950 dark:text-white hover:bg-purple-100"
                >
                  Student: <span className="font-mono text-purple-700">student / sunbeam@student</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: IDENTIFY USER FOR PASSWORD RESET */}
        {forgotStep === 1 && (
          <form onSubmit={handleRequestOtp} className="space-y-4 text-xs">
            <p className="text-xs text-stone-600 dark:text-purple-200">
              Enter your Registration ID and registered email address to receive a secure One-Time Password (OTP).
            </p>

            <div>
              <label className="block font-bold mb-1">Registration ID / Username</label>
              <input
                type="text"
                required
                value={fpUsername}
                onChange={(e) => setFpUsername(e.target.value)}
                placeholder="e.g. 001, student, SUN2026101"
                className="w-full p-2.5 rounded-xl border border-purple-900/20 bg-white dark:bg-slate-900 font-bold"
              />
            </div>

            <div>
              <label className="block font-bold mb-1">Registered Email Address</label>
              <input
                type="email"
                required
                value={fpEmail}
                onChange={(e) => setFpEmail(e.target.value)}
                placeholder="you@sunbeamschools.com"
                className="w-full p-2.5 rounded-xl border border-purple-900/20 bg-white dark:bg-slate-900 font-bold"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-purple-900 hover:bg-purple-800 text-white font-extrabold rounded-full cursor-pointer shadow"
            >
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>

            <button
              type="button"
              onClick={() => setForgotStep(0)}
              className="w-full text-center text-xs font-bold text-stone-500 hover:underline"
            >
              ← Back to Login
            </button>
          </form>
        )}

        {/* STEP 2: VERIFY OTP & ENTER NEW PASSWORD */}
        {forgotStep === 2 && (
          <form onSubmit={handleResetPassword} className="space-y-4 text-xs">
            {fpDemoOtpNote && (
              <div className="p-3 bg-amber-100 text-amber-900 rounded-xl font-bold text-xs">
                {fpDemoOtpNote}
              </div>
            )}

            <div>
              <label className="block font-bold mb-1">Enter 4-Digit OTP</label>
              <input
                type="text"
                required
                maxLength={6}
                value={fpOtp}
                onChange={(e) => setFpOtp(e.target.value)}
                placeholder="e.g. 1234"
                className="w-full p-2.5 rounded-xl border border-purple-900/20 bg-white dark:bg-slate-900 text-center font-mono font-black text-lg tracking-widest"
              />
            </div>

            <div>
              <label className="block font-bold mb-1">New Password</label>
              <input
                type="password"
                required
                minLength={4}
                value={fpNewPass}
                onChange={(e) => setFpNewPass(e.target.value)}
                placeholder="Enter new password"
                className="w-full p-2.5 rounded-xl border border-purple-900/20 bg-white dark:bg-slate-900 font-bold"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-emerald-700 hover:bg-emerald-600 text-white font-extrabold rounded-full cursor-pointer shadow"
            >
              {loading ? 'Updating Password...' : 'Verify OTP & Reset Password'}
            </button>

            <button
              type="button"
              onClick={() => setForgotStep(0)}
              className="w-full text-center text-xs font-bold text-stone-500 hover:underline"
            >
              ← Cancel & Back to Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
