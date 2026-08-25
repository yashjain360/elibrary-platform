'use client';

import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Sparkles,
  ArrowUp,
  GraduationCap,
} from 'lucide-react';

interface FooterProps {
  visitorCount?: number;
}

export default function Footer({ visitorCount = 14892 }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0C0B0A] text-[#F8F6F2] border-t-2 border-[#C9A227]/30 pt-16 pb-12 mt-20 relative overflow-hidden transition-colors">
      {/* Decorative Golden Ambient Glows */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[300px] bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[400px] h-[300px] bg-[#1E1B4B]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-12">
        {/* Tier 1 & 2: Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: School Identity & Visitor Counter (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#1E1B4B] via-[#4C1D95] to-[#C9A227] flex items-center justify-center text-white border border-[#C9A227]/40 shadow-lg">
                <BookOpen className="w-6 h-6 text-[#F8F6F2]" />
              </div>
              <div>
                <h3 className="font-extrabold text-xl font-sans tracking-tight text-white tracking-tight">
                  SUNBEAM SCHOOL, SARNATH
                </h3>
                <p className="text-xs text-[#C9A227] font-bold tracking-wider uppercase">
                  Central E-Library & Circulation OS
                </p>
              </div>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed max-w-md">
              A state-of-the-art institutional repository bridging physical library circulation with the National Digital Library of India, DIKSHA, NCERT e-books, and 24/7 AI-assisted academic guidance.
            </p>

            {/* Live Visitor Counter Badge */}
            <div className="inline-flex items-center gap-3 bg-[#151412] px-4 py-2 rounded-2xl border border-[#C9A227]/30 shadow-md">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400 block leading-none">
                  Total Knowledge Portal Visitors
                </span>
                <span className="text-sm font-black font-mono text-[#C9A227]">
                  {visitorCount.toLocaleString('en-IN')} Readers
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Digital Portals (3 cols) */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="font-extrabold text-sm uppercase tracking-widest text-[#C9A227] border-b border-[#C9A227]/20 pb-2">
              Academic Gateways
            </h4>
            <ul className="space-y-2 font-medium text-stone-300">
              <li>
                <a
                  href="https://ndl.iitkgp.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9A227] transition-colors"
                >
                  National Digital Library of India
                </a>
              </li>
              <li>
                <a
                  href="https://diksha.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9A227] transition-colors"
                >
                  DIKSHA National Portal
                </a>
              </li>
              <li>
                <a
                  href="https://epathshala.nic.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9A227] transition-colors"
                >
                  e-Pathshala NCERT Textbooks
                </a>
              </li>
              <li>
                <a
                  href="https://www.gutenberg.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9A227] transition-colors"
                >
                  Project Gutenberg Classics (70k+)
                </a>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#C9A227] transition-colors">
                  Student & Employee Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Library Contacts & Timing (4 cols) */}
          <div className="lg:col-span-4 space-y-3 text-xs">
            <h4 className="font-extrabold text-sm uppercase tracking-widest text-[#C9A227] border-b border-[#C9A227]/20 pb-2">
              Desk & Administration
            </h4>
            <div className="space-y-2.5 text-stone-300 font-medium">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
                <span>Sunbeam School Sarnath, Near Ashoka Pillar, Varanasi, UP – 221007</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C9A227] shrink-0" />
                <span>Mr. Tryambk Upadhyay: +91 70074 16512</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C9A227] shrink-0" />
                <span>tryambkupadhyay@gmail.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C9A227] shrink-0" />
                <span>Mon – Sat: 08:00 AM – 04:00 PM IST</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tier 3: Bottom Bar & Back-to-Top */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div>
            <p>
              © 2026–2027 <strong>Sunbeam School, Sarnath</strong>. All Rights Reserved. LibriSphere OS v2.4.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[#C9A227] font-bold">TheWebVale Fleet</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-900 hover:bg-[#C9A227] hover:text-stone-950 border border-[#C9A227]/30 text-stone-200 transition-all cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
