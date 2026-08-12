'use client';

import React, { useState } from 'react';
import { TESTIMONIALS } from '@/lib/data';
import { Quote, Star, CheckCircle, ShieldCheck, HeartHandshake, Award } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>('all');

  const filteredTestimonials = TESTIMONIALS.filter(
    (t) => selectedType === 'all' || t.type === selectedType
  );

  return (
    <section id="testimonials" className="py-20 bg-[#FAFAFA] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-pink-900 text-xs font-bold uppercase tracking-wider">
            <Quote className="w-3.5 h-3.5 text-pink-600" />
            Social Proof & Verified Stories
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A202C] tracking-tight">
            Voices of Impact & Trust
          </h2>
          <p className="text-base text-[#4A5568] leading-relaxed">
            Real stories from our youth leaders on the ground, direct beneficiaries, and institutional partners who verify our transparent operations.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'All Stories' },
            { id: 'volunteer', label: 'Youth Volunteers' },
            { id: 'beneficiary', label: 'Beneficiary Impact' },
            { id: 'partner', label: 'Institutional Partners' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedType(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedType === tab.id
                  ? 'bg-[#1A202C] text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Testimonials 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredTestimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-4">
                
                {/* Header Tag & Stars */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-md bg-[#2EC4B6]/10 text-[#2EC4B6] border border-[#2EC4B6]/30">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {t.typeLabel}
                  </span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Quote Text */}
                <p className="text-sm text-[#1A202C] italic leading-relaxed font-medium">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-[#2EC4B6]/40"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[#1A202C] flex items-center gap-1">
                      {t.name}
                      <CheckCircle className="w-3.5 h-3.5 text-[#2EC4B6]" />
                    </h3>
                    <p className="text-xs text-[#4A5568]">{t.role} • {t.location}</p>
                  </div>
                </div>

                {/* Impact Highlight Pill */}
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 text-[11px] text-[#2EC4B6] font-bold flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#2EC4B6] shrink-0" />
                  <span>{t.impactHighlight}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Transparency Banner */}
        <div className="mt-16 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#2EC4B6]/10 text-[#2EC4B6] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#1A202C]">100% NGO Financial Transparency</h3>
              <p className="text-xs text-[#4A5568]">
                InAmigos Foundation files annual audited statements, 80G tax exemptions, and NITI Aayog Darpan compliance.
              </p>
            </div>
          </div>
          <a
            href="http://www.inamigosfoundation.org.in"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl whitespace-nowrap transition-colors"
          >
            Visit Official Portal (inamigosfoundation.org.in)
          </a>
        </div>

      </div>
    </section>
  );
};
