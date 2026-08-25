'use client';

import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Sparkles,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  ArrowRight,
  BookmarkPlus,
  BookMarked,
  Search,
} from 'lucide-react';
import { LibraryStats, User } from '@/types';
import MotionReveal, { StaggerContainer, StaggerItem } from '@/components/ui/MotionReveal';
import { useSearch } from '@/components/ui/GlobalSearch';

interface HeroSectionProps {
  stats?: LibraryStats;
  user: User | null;
  onOpenLogin: () => void;
  onOpenRequisition: () => void;
}

export default function HeroSection({
  stats,
  user,
  onOpenLogin,
  onOpenRequisition,
}: HeroSectionProps) {
  const { openSearch } = useSearch();

  const totalTitles = stats?.totalBooks || 28;
  const activeLoans = stats?.activeLoans || 14;
  const membersCount = stats?.totalUsers || 120;

  return (
    <section className="relative pt-8 pb-16 overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#C9A227]/10 dark:bg-[#C9A227]/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulseGlow" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-[#6D28D9]/10 dark:bg-[#6D28D9]/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulseGlow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Hero Text & Search Trigger */}
          <div className="lg:col-span-7 space-y-6">
            <MotionReveal direction="up" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/40 text-[#C9A227] text-xs font-black uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Next-Gen Institutional E-Library</span>
              </div>
            </MotionReveal>

            <MotionReveal direction="up" delay={0.2}>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-sans tracking-tight text-stone-900 dark:text-white leading-[1.1] tracking-tight">
                Empowering Minds Through <span className="gold-text-gradient">Digital Wisdom</span> & Literary Heritage
              </h1>
            </MotionReveal>

            <MotionReveal direction="up" delay={0.3}>
              <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed max-w-2xl font-medium">
                Sunbeam School Sarnath’s unified library ecosystem seamlessly integrates the National Digital Library of India (NDLI), DIKSHA, NCERT curriculum, open e-books, and automated physical circulation with AI-powered study assistance.
              </p>
            </MotionReveal>

            {/* Quick Action Buttons */}
            <MotionReveal direction="up" delay={0.4}>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={openSearch}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#C9A227] via-[#DDB83C] to-[#C9A227] hover:from-[#DDB83C] hover:to-[#F0CF5C] text-stone-950 font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl hover:scale-102 active:scale-98 transition-all cursor-pointer gold-glow"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Catalog (Cmd+K)</span>
                </button>

                <button
                  onClick={onOpenRequisition}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-white dark:bg-[#151412] hover:bg-stone-100 dark:hover:bg-stone-900 border border-[#C9A227]/40 hover:border-[#C9A227] text-stone-900 dark:text-white font-bold text-xs transition-all cursor-pointer shadow-sm"
                >
                  <BookmarkPlus className="w-4 h-4 text-[#C9A227]" />
                  <span>Request Book Requisition</span>
                </button>
              </div>
            </MotionReveal>

            {/* Live Statistics Counter Bar */}
            <MotionReveal direction="up" delay={0.5}>
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#C9A227]/20">
                <div className="space-y-0.5">
                  <span className="text-2xl sm:text-3xl font-black font-mono text-stone-900 dark:text-white">
                    {totalTitles}+
                  </span>
                  <p className="text-[11px] font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                    Curated Volumes
                  </p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-2xl sm:text-3xl font-black font-mono text-[#C9A227]">
                    {activeLoans}
                  </span>
                  <p className="text-[11px] font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                    Active Checkouts
                  </p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-2xl sm:text-3xl font-black font-mono text-stone-900 dark:text-white">
                    {membersCount}+
                  </span>
                  <p className="text-[11px] font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                    Scholars & Faculty
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>

          {/* Right Column: 3 Role Launchpads */}
          <div className="lg:col-span-5">
            <MotionReveal direction="left" delay={0.3}>
              <div className="space-y-3.5 bg-gradient-to-br from-[#1E1B4B]/90 via-[#2E1065]/90 to-[#0F0E0D]/95 text-white p-6 sm:p-7 rounded-3xl border-2 border-[#C9A227]/35 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#C9A227]/10 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-xs font-black uppercase tracking-widest text-[#C9A227] flex items-center gap-1.5">
                    <BookMarked className="w-4 h-4" /> Role Access Hubs
                  </span>
                  <span className="text-[10px] text-stone-300 font-mono">Sunbeam Sarnath</span>
                </div>

                <div className="space-y-3">
                  {/* Student Card */}
                  <Link
                    href="/student"
                    className="block p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#C9A227]/50 transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                          <GraduationCap className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-sm text-white group-hover:text-[#C9A227] transition-colors">
                            Student Knowledge Desk
                          </h4>
                          <p className="text-[11px] text-stone-300">
                            Active loans, 1-click renewals, AI study assistant & goals
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#C9A227] group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                    </div>
                  </Link>

                  {/* Faculty Card */}
                  <Link
                    href="/faculty"
                    className="block p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#C9A227]/50 transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                          <Briefcase className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-sm text-white group-hover:text-[#C9A227] transition-colors">
                            Faculty & Employee Suite
                          </h4>
                          <p className="text-[11px] text-stone-300">
                            10-book circulation, teacher journals & department requisitions
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#C9A227] group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                    </div>
                  </Link>

                  {/* Librarian Command Center Card */}
                  <Link
                    href="/admin"
                    className="block p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#C9A227]/50 transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#C9A227]/20 text-[#C9A227] flex items-center justify-center">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-sm text-white group-hover:text-[#C9A227] transition-colors">
                            Librarian Master Command Center
                          </h4>
                          <p className="text-[11px] text-stone-300">
                            Circulation POS, Excel bulk user import & procurement export
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#C9A227] group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                    </div>
                  </Link>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
