'use client';

import React from 'react';
import { BookOpen, Phone, Mail, MapPin, ShieldCheck, ArrowUp } from 'lucide-react';

interface FooterProps {
  visitorCount?: number;
}

export default function Footer({ visitorCount = 14892 }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentDate = new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  return (
    <footer className="bg-[#4C1D95] text-purple-100 pt-16 pb-12 border-t-4 border-amber-500 relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: School Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center text-purple-950 font-bold shadow-lg">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-white font-serif">Sunbeam School</h3>
                <p className="text-xs text-amber-400 font-bold tracking-widest uppercase">Sarnath, Varanasi</p>
              </div>
            </div>
            <p className="text-xs text-purple-200 leading-relaxed">
              Empowering learners through knowledge, curated physical collections, verified open-access research repositories, and interactive AI study companions.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-300">
              <ShieldCheck className="w-4 h-4" />
              <span>Affiliated to CBSE, New Delhi</span>
            </div>
          </div>

          {/* Col 2: Administration */}
          <div>
            <h4 className="font-bold text-sm text-amber-400 uppercase tracking-wider mb-4 border-b border-purple-800 pb-2">
              Library Administration
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="bg-white/5 p-2.5 rounded-lg border border-white/10">
                <span className="block font-bold text-white text-sm">Mr. Tryambk Upadhyay</span>
                <span className="text-amber-300 font-semibold">Head Librarian & E-Library Architect</span>
                <div className="mt-1 text-[11px] text-purple-200">
                  <p>📞 +91 70074 16512</p>
                  <p>✉️ tryambkupadhyay@gmail.com</p>
                </div>
              </li>
              <li className="bg-white/5 p-2.5 rounded-lg border border-white/10">
                <span className="block font-bold text-white text-sm">Mrs. Tanuja Singh</span>
                <span className="text-amber-300 font-semibold">Principal, Sunbeam School Sarnath</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="font-bold text-sm text-amber-400 uppercase tracking-wider mb-4 border-b border-purple-800 pb-2">
              Quick Portals
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#digital-libraries" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span>→</span> National Digital Library of India
                </a>
              </li>
              <li>
                <a href="#digital-libraries" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span>→</span> DIKSHA NCERT Portal
                </a>
              </li>
              <li>
                <a href="#exam-corner" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span>→</span> CBSE Academic Sample Papers
                </a>
              </li>
              <li>
                <a href="#ai-tools" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span>→</span> AI Academic Research Tools
                </a>
              </li>
              <li>
                <a href="#periodicals" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span>→</span> Faculty Journals & Magazines
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Timings & Location */}
          <div>
            <h4 className="font-bold text-sm text-amber-400 uppercase tracking-wider mb-4 border-b border-purple-800 pb-2">
              Hours & Access
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Sunbeam School Sarnath Campus, Near Sarnath Railway Station, Varanasi, U.P. 221007</span>
              </div>
              <p className="bg-purple-900/60 p-2 rounded border border-purple-700/50">
                ⏰ <strong>Physical Library:</strong> Mon–Sat 8:00 AM – 4:30 PM<br />
                🌐 <strong>Digital LibriSphere OS:</strong> 24×7 Universal Access
              </p>
            </div>
          </div>
        </div>

        {/* Live counter bar */}
        <div className="pt-6 border-t border-purple-800/80 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-6 flex-wrap">
            <div>
              <span className="text-purple-300">Total Portal Visitors: </span>
              <strong className="text-amber-400 text-sm font-mono">{visitorCount.toLocaleString('en-IN')}</strong>
            </div>
            <div>
              <span className="text-purple-300">Last Catalog Update: </span>
              <strong className="text-white">{currentDate}</strong>
            </div>
            <div>
              <span className="text-purple-300">Academic Session: </span>
              <strong className="text-emerald-400">2026–2027</strong>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-purple-300">
              © {new Date().getFullYear()} Sunbeam School Sarnath. All rights reserved.
            </p>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 flex items-center justify-center shadow cursor-pointer transition-transform hover:-translate-y-0.5"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
