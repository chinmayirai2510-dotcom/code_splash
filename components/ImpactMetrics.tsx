'use client';

import React, { useState } from 'react';
import { IMPACT_METRICS } from '@/lib/data';
import { HeartHandshake, PawPrint, GraduationCap, Users, Calculator, ArrowRight, Check } from 'lucide-react';

interface ImpactMetricsProps {
  onOpenDonate: (causeId?: string) => void;
}

export const ImpactMetrics: React.FC<ImpactMetricsProps> = ({ onOpenDonate }) => {
  const [calculatorAmount, setCalculatorAmount] = useState<number>(1000);

  // Icon mapping helper
  const renderIcon = (name: string) => {
    switch (name) {
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-[#2EC4B6]" />;
      case 'PawPrint':
        return <PawPrint className="w-6 h-6 text-[#F59E0B]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-sky-600" />;
      case 'Users':
        return <Users className="w-6 h-6 text-pink-600" />;
      default:
        return <HeartHandshake className="w-6 h-6 text-[#2EC4B6]" />;
    }
  };

  // Calculate impact outcomes based on donation amount
  const mealsForAnimals = Math.floor((calculatorAmount / 500) * 10);
  const schoolKits = Math.floor(calculatorAmount / 1000);
  const sanitaryPads = Math.floor(calculatorAmount / 250) * 5;
  const taxSavings80G = Math.floor(calculatorAmount * 0.5 * 0.3); // Approximate 80G tax benefit

  return (
    <section id="impact" className="py-20 bg-white relative border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2EC4B6]/10 text-[#2EC4B6] text-xs font-bold uppercase tracking-wider">
            Verifiable Grassroots Impact
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A202C] tracking-tight">
            Measurable Change Across India
          </h2>
          <p className="text-base text-[#4A5568] leading-relaxed">
            Every rupee donated to InAmigos Foundation directly funds verified field projects. Here is our cumulative impact track record driven by 1,850+ youth volunteers.
          </p>
        </div>

        {/* 4-Column Live Metric Counters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="bg-[#FAFAFA] hover:bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#2EC4B6]/50 hover:shadow-xl hover:shadow-[#2EC4B6]/10 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {renderIcon(metric.iconName)}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#1A202C] tracking-tight">
                {metric.number.toLocaleString('en-IN')}{metric.suffix}
              </div>
              <h3 className="text-base font-bold text-[#2EC4B6] mt-1 mb-2">
                {metric.label}
              </h3>
              <p className="text-xs text-[#4A5568] leading-relaxed">
                {metric.description}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Real-Time Impact Calculator Box */}
        <div className="bg-gradient-to-br from-[#1A202C] via-[#2D3748] to-[#1A202C] rounded-3xl p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden">
          
          {/* Subtle Graphic Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#2EC4B6]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Column: Slider Controls */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2EC4B6] bg-[#2EC4B6]/15 px-3 py-1 rounded-full border border-[#2EC4B6]/30">
                <Calculator className="w-3.5 h-3.5" />
                Interactive Impact Calculator
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                See What Your Support Unlocks in Real Time
              </h3>
              
              <p className="text-sm text-slate-300 leading-relaxed">
                Drag the slider below to see how your tax-deductible contribution is converted directly into meals, education, and health supplies.
              </p>

              {/* Slider Input */}
              <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400 font-medium">Select Contribution Amount</span>
                  <span className="text-2xl font-extrabold text-[#2EC4B6]">
                    ₹{calculatorAmount.toLocaleString('en-IN')}
                  </span>
                </div>

                <input
                  type="range"
                  min="250"
                  max="10000"
                  step="250"
                  value={calculatorAmount}
                  onChange={(e) => setCalculatorAmount(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#2EC4B6]"
                />

                <div className="flex justify-between text-xs text-slate-400 font-medium">
                  <span>₹250</span>
                  <span>₹2,500</span>
                  <span>₹5,000</span>
                  <span>₹10,000</span>
                </div>
              </div>
            </div>

            {/* Right Column: Calculated Direct Outputs */}
            <div className="lg:col-span-6 bg-slate-900/90 rounded-2xl p-6 border border-slate-700 space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Your ₹{calculatorAmount.toLocaleString('en-IN')} Impact Allocation Breakdown:
              </h4>

              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                      <PawPrint className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Street Animal Feeding</p>
                      <p className="text-xs text-slate-400">Nutritious meals & emergency hydration</p>
                    </div>
                  </div>
                  <span className="text-lg font-extrabold text-amber-400">
                    {mealsForAnimals > 0 ? `${mealsForAnimals} Meals` : '1 Meals'}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Child School Stationery</p>
                      <p className="text-xs text-slate-400">Books, bags, pens & mentor access</p>
                    </div>
                  </div>
                  <span className="text-lg font-extrabold text-sky-400">
                    {schoolKits > 0 ? `${schoolKits} Kit${schoolKits > 1 ? 's' : ''}` : 'Basic Kit'}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0">
                      <HeartHandshake className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Hygiene & Health Packs</p>
                      <p className="text-xs text-slate-400">Biodegradable pads & wellness kits</p>
                    </div>
                  </div>
                  <span className="text-lg font-extrabold text-pink-400">
                    {sanitaryPads} Packs
                  </span>
                </div>
              </div>

              {/* Tax Benefit note */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
                <span className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-[#2EC4B6]" />
                  Estimated 80G Tax Saving:
                </span>
                <span className="font-bold text-[#2EC4B6]">~₹{taxSavings80G}</span>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onOpenDonate()}
                className="w-full py-3 px-4 bg-[#FF6B35] hover:bg-[#E85A24] text-white font-bold rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <span>Donate ₹{calculatorAmount.toLocaleString('en-IN')} Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
