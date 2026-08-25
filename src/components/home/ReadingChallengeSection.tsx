'use client';

import React from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Flame, Sparkles, Award, CheckCircle2 } from 'lucide-react';
import MotionReveal from '@/components/ui/MotionReveal';

export default function ReadingChallengeSection() {
  const triggerConfetti = () => {
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <MotionReveal direction="up" delay={0.1}>
        <div className="bg-gradient-to-r from-[#1E1B4B] via-[#2E1065] to-[#151412] text-white rounded-3xl p-8 sm:p-10 shadow-2xl border-2 border-[#C9A227]/40 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 bg-[#C9A227] text-stone-950 font-black text-xs uppercase tracking-wider px-3.5 py-1 rounded-full shadow">
                <Trophy className="w-4 h-4" /> Annual Reading Challenge 2026–27
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold font-sans tracking-tight text-white">
                Read 20 Books • Earn the <span className="text-[#C9A227]">Century Reader Medal</span>
              </h2>

              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-medium">
                Cultivate lifelong intellectual curiosity. Log your physical and digital book readings on LibriSphere OS to unlock milestone certificates, reading streak medals, and Annual Day academic honors.
              </p>

              {/* Live Progress Bar */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs font-bold text-[#C9A227]">
                  <span>School-Wide Target: 5,000 Volumes</span>
                  <span>3,420 Completed (68%)</span>
                </div>
                <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/20">
                  <div
                    className="h-full bg-gradient-to-r from-[#C9A227] to-[#DDB83C] rounded-full transition-all duration-1000 shadow-sm"
                    style={{ width: '68%' }}
                  />
                </div>
              </div>

              {/* Badges row */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                <span className="flex items-center gap-1.5 text-xs font-bold bg-white/10 px-3 py-1.5 rounded-full border border-white/20 text-stone-200">
                  <Flame className="w-4 h-4 text-orange-400" /> 7-Day Streak
                </span>
                <span className="flex items-center gap-1.5 text-xs font-bold bg-white/10 px-3 py-1.5 rounded-full border border-white/20 text-stone-200">
                  <Award className="w-4 h-4 text-[#C9A227]" /> Science Pioneer
                </span>
                <span className="flex items-center gap-1.5 text-xs font-bold bg-white/10 px-3 py-1.5 rounded-full border border-white/20 text-stone-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Class 8 Leaderboard #1
                </span>
              </div>
            </div>

            {/* Right Column: Interactive Cheer Card */}
            <div className="lg:col-span-5 bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/15 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#C9A227] text-stone-950 flex items-center justify-center mx-auto shadow-xl">
                <Trophy className="w-8 h-8" />
              </div>
              <h3 className="font-extrabold text-lg text-white">Join the Reading Challenge Today</h3>
              <p className="text-xs text-stone-300">
                Scholars from Class 1 to 12 are automatically enrolled upon checking out their first physical or digital title.
              </p>
              <button
                onClick={triggerConfetti}
                className="w-full py-3 bg-gradient-to-r from-[#C9A227] via-[#DDB83C] to-[#C9A227] hover:from-[#DDB83C] hover:to-[#F0CF5C] text-stone-950 font-black text-xs uppercase tracking-wider rounded-full shadow-lg cursor-pointer transition-all hover:scale-102 gold-glow"
              >
                🎉 Celebrate Our Readers!
              </button>
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
