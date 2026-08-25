'use client';

import React from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Flame, Sparkles, Award, CheckCircle2 } from 'lucide-react';

export default function ReadingChallengeSection() {
  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-[#4C1D95] via-[#6D28D9] to-[#5B21B6] text-white rounded-3xl p-8 sm:p-10 shadow-2xl border-2 border-amber-400/50 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 bg-amber-500 text-stone-950 font-black text-xs uppercase tracking-wider px-3.5 py-1 rounded-full shadow">
              <Trophy className="w-4 h-4" /> Annual Reading Challenge 2026–27
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-white">
              Read 20 Books • Earn the <span className="text-amber-400">Century Reader Badge</span>
            </h2>

            <p className="text-xs sm:text-sm text-purple-100 leading-relaxed">
              Cultivate lifelong intellectual curiosity. Log your physical and digital book readings on LibriSphere OS to unlock milestone certificates, reading streak medals, and Annual Day honors.
            </p>

            {/* Live Progress Bar */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-bold text-amber-300">
                <span>School-Wide Target: 5,000 Books</span>
                <span>3,420 Completed (68%)</span>
              </div>
              <div className="w-full h-4 bg-white/20 rounded-full overflow-hidden p-0.5 border border-white/30">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-1000 shadow-sm"
                  style={{ width: '68%' }}
                />
              </div>
            </div>

            {/* Badges row */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="flex items-center gap-1.5 text-xs font-bold bg-white/10 px-3 py-1.5 rounded-full border border-white/20">
                <Flame className="w-4 h-4 text-orange-400" /> 7-Day Reading Streak
              </span>
              <span className="flex items-center gap-1.5 text-xs font-bold bg-white/10 px-3 py-1.5 rounded-full border border-white/20">
                <Award className="w-4 h-4 text-amber-400" /> Science Pioneer Medal
              </span>
              <span className="flex items-center gap-1.5 text-xs font-bold bg-white/10 px-3 py-1.5 rounded-full border border-white/20">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Class 8 Leaderboard #1
              </span>
            </div>
          </div>

          {/* Right Column: CTA Box */}
          <div className="lg:col-span-5 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center mx-auto shadow-lg">
              <Trophy className="w-8 h-8" />
            </div>
            <h3 className="font-extrabold text-lg text-white">Join the Reading Challenge Today</h3>
            <p className="text-xs text-purple-200">
              Students from Class 1 to 12 are automatically enrolled upon checking out their first physical or digital title.
            </p>
            <button
              onClick={triggerConfetti}
              className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-black text-xs uppercase tracking-wider rounded-full shadow-lg cursor-pointer transition-all hover:scale-102"
            >
              🎉 Cheer On Our Readers!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
