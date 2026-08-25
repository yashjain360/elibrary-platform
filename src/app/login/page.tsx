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
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { Role } from '@/types';
import ThemeToggle from '@/components/ui/ThemeToggle';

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
        // Fallback cookie and storage hydration
        if (data.token) {
          document.cookie = `auth_token=${data.token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
          document.cookie = `auth-token=${data.token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
          try {
            localStorage.setItem('elibrary_user', JSON.stringify(data.user));
            localStorage.setItem('elibrary_token', data.token);
          } catch (_) {}
        }

        // Determine destination route
        let destination = '/student';
        if (data.user.role === 'admin') destination = '/admin';
        else if (data.user.role === 'teacher') destination = '/faculty';

        try {
          const params = new URLSearchParams(window.location.search);
          const redirectParam = params.get('redirect');
          if (redirectParam && redirectParam.startsWith('/')) {
            destination = redirectParam;
          }
        } catch (_) {}

        // Full browser navigation to guarantee cookie transmission to Edge middleware
        window.location.href = destination;
      } else {
        setErrorMsg(data.error || 'Authentication failed. Please check credentials.');
      }
    } catch (e: any) {
      setErrorMsg('Network error logging in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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
    <div className="min-h-screen bg-gradient-to-br from-[#0C0B0A] via-[#1E1B4B] to-[#0A091A] flex items-center justify-center p-4 text-stone-900 relative">
      {/* Background ambient glows */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#6D28D9]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Top right theme toggle */}
      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      <div className="relative w-full max-w-md bg-white dark:bg-[#151412] rounded-3xl p-8 shadow-2xl border-2 border-[#C9A227]/40 text-stone-900 dark:text-white">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C9A227] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Main Portal
        </Link>

        {/* Header Badge */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#1E1B4B] via-[#4C1D95] to-[#C9A227] flex items-center justify-center text-white mx-auto shadow-xl border border-[#C9A227]/40 mb-3">
            <BookOpen className="w-7 h-7 text-[#F8F6F2]" />
          </div>
          <h2 className="text-2xl font-black font-sans tracking-tight text-stone-900 dark:text-white">
            {forgotStep === 0 ? 'LibriSphere OS Login' : 'Password Recovery'}
          </h2>
          <p className="text-xs text-[#C9A227] font-bold uppercase tracking-wider mt-0.5">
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
          <div className="mb-4 p-3 rounded-xl bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300 text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* STEP 0: STANDARD LOGIN */}
        {forgotStep === 0 && (
          <div>
            {/* Role Switcher Tabs */}
            <div className="flex bg-stone-100 dark:bg-stone-900 p-1 rounded-full mb-6 text-xs font-bold border border-[#C9A227]/20">
              <button
                type="button"
                onClick={() => handleQuickFill('student', 'student', 'sunbeam@student')}
                className={`flex-1 py-2 rounded-full cursor-pointer transition-all ${
                  activeRole === 'student'
                    ? 'bg-[#C9A227] text-stone-950 shadow font-black'
                    : 'text-stone-600 dark:text-stone-300 hover:text-[#C9A227]'
                }`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('teacher', '001', '111')}
                className={`flex-1 py-2 rounded-full cursor-pointer transition-all ${
                  activeRole === 'teacher'
                    ? 'bg-[#C9A227] text-stone-950 shadow font-black'
                    : 'text-stone-600 dark:text-stone-300 hover:text-[#C9A227]'
                }`}
              >
                Employee
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('admin', '111', 'Sunbeam@111')}
                className={`flex-1 py-2 rounded-full cursor-pointer transition-all ${
                  activeRole === 'admin'
                    ? 'bg-[#C9A227] text-stone-950 shadow font-black'
                    : 'text-stone-600 dark:text-stone-300 hover:text-[#C9A227]'
                }`}
              >
                Admin
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-xs">
              <div>
                <label className="block font-extrabold uppercase tracking-wider text-stone-700 dark:text-stone-300 mb-1">
                  Registration No. / Username / ID
                </label>
                <div className="flex items-center gap-2 bg-stone-50 dark:bg-stone-900 p-3 rounded-xl border border-stone-200 dark:border-stone-800 focus-within:border-[#C9A227]">
                  <UserIcon className="w-4 h-4 text-[#C9A227]" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. 001, 111, student"
                    className="w-full bg-transparent outline-none font-bold text-stone-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-extrabold uppercase tracking-wider text-stone-700 dark:text-stone-300 mb-1">
                  Password
                </label>
                <div className="flex items-center gap-2 bg-stone-50 dark:bg-stone-900 p-3 rounded-xl border border-stone-200 dark:border-stone-800 focus-within:border-[#C9A227]">
                  <Lock className="w-4 h-4 text-[#C9A227]" />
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
                <span className="text-stone-500">Need credentials? Ask Librarian</span>
                <button
                  type="button"
                  onClick={() => {
                    setForgotStep(1);
                    setErrorMsg('');
                  }}
                  className="font-extrabold text-[#C9A227] hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-[#C9A227] via-[#DDB83C] to-[#C9A227] hover:from-[#DDB83C] hover:to-[#F0CF5C] text-stone-950 font-black text-sm uppercase tracking-wider rounded-full shadow-lg cursor-pointer transition-all disabled:opacity-50 flex items-center justify-center gap-2 gold-glow"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
              </button>
            </form>

            {/* Quick Demo Credentials Helper */}
            <div className="mt-6 pt-4 border-t border-stone-200 dark:border-stone-800 text-[11px] space-y-1.5 bg-stone-50 dark:bg-stone-900/60 p-3 rounded-2xl">
              <p className="font-extrabold uppercase tracking-wider text-[#C9A227]">
                ⚡ Instant Demo Logins:
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => handleQuickFill('teacher', '001', '111')}
                  className="px-2.5 py-1 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg font-semibold text-stone-900 dark:text-white hover:border-[#C9A227]"
                >
                  Employee: <span className="font-mono text-[#C9A227]">001 / 111</span>
                </button>
                <button
                  onClick={() => handleQuickFill('admin', '111', 'Sunbeam@111')}
                  className="px-2.5 py-1 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg font-semibold text-stone-900 dark:text-white hover:border-[#C9A227]"
                >
                  Admin: <span className="font-mono text-[#C9A227]">111 / Sunbeam@111</span>
                </button>
                <button
                  onClick={() => handleQuickFill('student', 'student', 'sunbeam@student')}
                  className="px-2.5 py-1 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg font-semibold text-stone-900 dark:text-white hover:border-[#C9A227]"
                >
                  Student: <span className="font-mono text-[#C9A227]">student / sunbeam@student</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: IDENTIFY USER FOR PASSWORD RESET */}
        {forgotStep === 1 && (
          <form onSubmit={handleRequestOtp} className="space-y-4 text-xs">
            <p className="text-xs text-stone-600 dark:text-stone-300">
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
                className="w-full p-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 font-bold text-stone-900 dark:text-white outline-none focus:border-[#C9A227]"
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
                className="w-full p-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 font-bold text-stone-900 dark:text-white outline-none focus:border-[#C9A227]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#C9A227] text-stone-950 font-black uppercase tracking-wider rounded-full cursor-pointer shadow"
            >
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>

            <button
              type="button"
              onClick={() => setForgotStep(0)}
              className="w-full text-center text-xs font-bold text-stone-400 hover:underline"
            >
              ← Back to Login
            </button>
          </form>
        )}

        {/* STEP 2: VERIFY OTP & ENTER NEW PASSWORD */}
        {forgotStep === 2 && (
          <form onSubmit={handleResetPassword} className="space-y-4 text-xs">
            {fpDemoOtpNote && (
              <div className="p-3 bg-[#C9A227]/20 text-[#C9A227] rounded-xl font-bold text-xs border border-[#C9A227]/40">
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
                className="w-full p-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-center font-mono font-black text-lg tracking-widest text-stone-900 dark:text-white"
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
                className="w-full p-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 font-bold text-stone-900 dark:text-white"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-full cursor-pointer shadow"
            >
              {loading ? 'Updating Password...' : 'Verify OTP & Reset Password'}
            </button>

            <button
              type="button"
              onClick={() => setForgotStep(0)}
              className="w-full text-center text-xs font-bold text-stone-400 hover:underline"
            >
              ← Cancel & Back to Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
