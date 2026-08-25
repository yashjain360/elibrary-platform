'use client';

import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Sparkles,
  Search,
  BookmarkPlus,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  Users,
  Compass,
  ArrowRight,
} from 'lucide-react';
import { User, LibraryStats } from '@/types';

interface HeroSectionProps {
  stats?: LibraryStats;
  user: User | null;
  onOpenLogin: () => void;
  onOpenRequisition: () => void;
}

export default function HeroSection({ stats, user, onOpenLogin, onOpenRequisition }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#6D28D9] via-[#4C1D95] to-[#7C3AED] text-white pt-16 pb-24 px-4 sm:px-6 lg:px-8 border-b-8 border-amber-500">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Vision & Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Welcome Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-extrabold text-xs uppercase tracking-wider px-4 py-1.5 rounded-full shadow-md">
              <Sparkles className="w-4 h-4" />
              <span>Sunbeam School, Sarnath E-Library</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif leading-tight tracking-tight">
              A World-Class Digital Gateway to <span className="text-amber-400">Knowledge & Learning</span>
            </h1>

            <p className="text-purple-100 text-sm sm:text-base max-w-2xl leading-relaxed">
              Seamlessly integrating physical book circulation, verified open-access research repositories, NCERT e-content, and 24/7 AI-powered academic assistance for students and faculty.
            </p>

            {/* Quick Statistics Counter */}
            <div className="grid grid-cols-3 gap-4 pt-2 pb-2 max-w-lg mx-auto lg:mx-0">
              <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/15 text-center">
                <span className="block text-2xl sm:text-3xl font-black text-amber-400 font-mono">
                  {stats?.totalBooks || 45}+
                </span>
                <span className="text-[11px] font-bold text-purple-200 uppercase tracking-wider">Catalog Titles</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/15 text-center">
                <span className="block text-2xl sm:text-3xl font-black text-amber-400 font-mono">
                  {stats?.totalVisitors ? stats.totalVisitors.toLocaleString('en-IN') : '14,890'}
                </span>
                <span className="text-[11px] font-bold text-purple-200 uppercase tracking-wider">Total Visits</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/15 text-center">
                <span className="block text-2xl sm:text-3xl font-black text-amber-400 font-mono">24/7</span>
                <span className="text-[11px] font-bold text-purple-200 uppercase tracking-wider">AI Copilot</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#catalog"
                className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-extrabold text-sm px-6 py-3 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer transition-all"
              >
                <Search className="w-4 h-4" /> Explore Catalog
              </a>

              <button
                onClick={onOpenRequisition}
                className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold text-sm px-5 py-3 rounded-full border border-white/30 hover:-translate-y-0.5 cursor-pointer transition-all"
              >
                <BookmarkPlus className="w-4 h-4 text-amber-400" /> Book Requisition
              </button>

              {!user && (
                <button
                  onClick={onOpenLogin}
                  className="flex items-center gap-2 bg-purple-950/60 hover:bg-purple-950 text-amber-300 font-bold text-sm px-5 py-3 rounded-full border border-amber-500/40 hover:-translate-y-0.5 cursor-pointer transition-all"
                >
                  <Users className="w-4 h-4" /> Login Portal
                </button>
              )}
            </div>
          </div>

          {/* Right Column: 3D Book Motif & Role Dashboard Quick Launchers */}
          <div className="lg:col-span-5 space-y-4">
            {/* 3 Role Launchpad Card Grid */}
            <div className="bg-white/10 backdrop-blur-lg p-5 rounded-3xl border border-white/20 shadow-2xl space-y-3">
              <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Compass className="w-4 h-4" /> Dedicated Role Suites
                </span>
                <span className="text-[10px] bg-white/10 text-purple-200 px-2 py-0.5 rounded-full font-bold">
                  Role-Based Access
                </span>
              </div>

              {/* Student Desk */}
              <Link
                href="/student"
                className="block p-3 rounded-2xl bg-gradient-to-r from-blue-600/30 to-indigo-600/30 hover:from-blue-600/50 hover:to-indigo-600/50 border border-blue-400/30 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center text-white font-bold shadow">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-white group-hover:text-amber-300 transition-colors">
                        Student Knowledge Desk
                      </h4>
                      <p className="text-[11px] text-blue-200">Active loans, reading goals, Kids Zone, CBSE exam corner</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-blue-300 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              {/* Faculty Suite */}
              <Link
                href="/faculty"
                className="block p-3 rounded-2xl bg-gradient-to-r from-emerald-600/30 to-teal-600/30 hover:from-emerald-600/50 hover:to-teal-600/50 border border-emerald-400/30 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white font-bold shadow">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-white group-hover:text-amber-300 transition-colors">
                        Faculty & Employee Suite
                      </h4>
                      <p className="text-[11px] text-emerald-200">Teacher periodicals, curriculum kits, 10-book extended limit</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-300 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              {/* Admin Command Center */}
              <Link
                href="/admin"
                className="block p-3 rounded-2xl bg-gradient-to-r from-amber-600/30 to-orange-600/30 hover:from-amber-600/50 hover:to-orange-600/50 border border-amber-400/30 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-stone-950 font-bold shadow">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-white group-hover:text-amber-300 transition-colors">
                        Librarian Master Command Center
                      </h4>
                      <p className="text-[11px] text-amber-200">Circulation POS, Excel bulk user upload, Requisition approvals</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-amber-300 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
