'use client';

import React from 'react';
import { Heart, Users, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Award, Zap, Smile } from 'lucide-react';

interface HeroSectionProps {
  onOpenDonate: (causeId?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDonate }) => {
  const quickImpactOptions = [
    { amount: '₹500', impact: 'Feeds 10 Stray Dogs for 3 Days', causeId: 'c2' },
    { amount: '₹1,000', impact: 'Sponsors 1 Girl Child School Kit', causeId: 'c1' },
    { amount: '₹2,500', impact: 'Provides Hygiene Kits for 10 Women', causeId: 'c3' },
  ];

  return (
    <section id="hero" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-gradient-to-b from-[#2EC4B6]/5 via-white to-slate-50">
      
      {/* Decorative Background Accents */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-r from-[#2EC4B6]/15 via-amber-200/15 to-[#FF6B35]/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column: High Impact Copy & Dual CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Trust Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2EC4B6]/10 border border-[#2EC4B6]/30 text-[#2EC4B6] text-xs sm:text-sm font-semibold shadow-2xs">
              <Sparkles className="w-4 h-4 text-[#2EC4B6]" />
              <span>Youth-Led Indian NGO • 80G Tax Exemption Certified</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#1A202C] tracking-tight leading-[1.15]">
              Empowering Youth. <br />
              <span className="bg-gradient-to-r from-[#2EC4B6] via-teal-500 to-[#1A202C] bg-clip-text text-transparent">
                Transforming Lives.
              </span> <br />
              Saving Communities.
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-[#4A5568] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              InAmigos Foundation connects passionate young leaders to drive measurable grass-root change across <strong className="text-slate-800 font-semibold">Child Education</strong>, <strong className="text-slate-800 font-semibold">Stray Animal Rescue</strong>, and <strong className="text-slate-800 font-semibold">Women Empowerment</strong> across 18+ cities in India.
            </p>

            {/* Dual CTAs Container */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              
              {/* Primary Dual CTA: High-Conversion Donate Button */}
              <button
                onClick={() => onOpenDonate()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-base font-bold text-white bg-[#FF6B35] hover:bg-[#E85A24] active:scale-98 rounded-xl shadow-lg shadow-[#FF6B35]/30 transition-all cursor-pointer group"
              >
                <Heart className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
                <span>Donate to a Cause</span>
                <ArrowRight className="w-4 h-4 opacity-80 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Secondary Dual CTA: Youth Volunteer Onboarding */}
              <a
                href="#volunteer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-bold text-[#2EC4B6] bg-white hover:bg-[#2EC4B6]/10 border-2 border-[#2EC4B6] rounded-xl shadow-xs transition-all text-center"
              >
                <Users className="w-5 h-5" />
                <span>Become a Youth Volunteer</span>
              </a>
            </div>

            {/* Quick Impact Selector Pills */}
            <div className="pt-4 border-t border-slate-200/80">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4A5568] mb-3">
                ⚡ Quick Impact Direct Calculator
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {quickImpactOptions.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => onOpenDonate(opt.causeId)}
                    className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#2EC4B6] hover:bg-[#2EC4B6]/5 text-left transition-all group flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-extrabold text-[#2EC4B6] text-sm">{opt.amount}</span>
                      <span className="text-[10px] font-bold text-[#FF6B35] opacity-0 group-hover:opacity-100 transition-opacity">
                        Give →
                      </span>
                    </div>
                    <span className="text-xs text-[#4A5568] font-medium leading-snug mt-1">{opt.impact}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Micro Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-[#4A5568] pt-2">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#2EC4B6]" />
                100% Tax Deductible (80G)
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#2EC4B6]" />
                Transparent Utilization Reports
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#2EC4B6]" />
                Instant Tax Receipt PDF
              </span>
            </div>

          </div>

          {/* Right Hero Column: Visual Hero Card & Dynamic Impact Spotlight */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Glow Frame */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#2EC4B6] via-amber-400 to-[#FF6B35] rounded-3xl blur-lg opacity-30 animate-pulse" />

              {/* Main Feature Imagery Card */}
              <div className="relative rounded-2xl bg-white p-3 shadow-xl border border-slate-100 overflow-hidden">
                <div className="relative h-72 sm:h-80 rounded-xl overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000&auto=format&fit=crop"
                    alt="InAmigos Youth Volunteers Educating Children"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-5 text-white">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded-full w-max mb-1">
                      Featured Cause
                    </span>
                    <h3 className="text-lg font-bold text-white">Project Shiksha: Education for All</h3>
                    <p className="text-xs text-slate-200 line-clamp-2 mt-0.5">
                      Bringing weekend learning circles, stationery, and mentor circles to 3,500+ underprivileged students.
                    </p>
                  </div>
                </div>

                {/* Floating Highlight Cards */}
                <div className="grid grid-cols-2 gap-3 mt-3">
                  <div className="bg-[#2EC4B6]/10 border border-[#2EC4B6]/20 rounded-xl p-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#2EC4B6] text-white flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Volunteers</p>
                      <p className="text-sm font-extrabold text-[#1A202C]">1,850+ Youth</p>
                    </div>
                  </div>

                  <div className="bg-amber-50/80 border border-amber-100 rounded-xl p-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Cities</p>
                      <p className="text-sm font-extrabold text-[#1A202C]">18+ Indian Cities</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
