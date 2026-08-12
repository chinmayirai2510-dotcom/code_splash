'use client';

import React, { useState } from 'react';
import { CAMPAIGNS, Campaign } from '@/lib/data';
import { Heart, Search, Filter, Clock, Users, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

interface CampaignsGridProps {
  onOpenDonate: (campaignId?: string) => void;
}

export const CampaignsGrid: React.FC<CampaignsGridProps> = ({ onOpenDonate }) => {
  const [selectedCause, setSelectedCause] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filterTabs = [
    { id: 'all', label: 'All Causes' },
    { id: 'education', label: 'Child Education' },
    { id: 'animal', label: 'Animal Welfare' },
    { id: 'women', label: 'Women Empowerment' },
    { id: 'community', label: 'Community Relief' },
  ];

  const filteredCampaigns = CAMPAIGNS.filter((c) => {
    const matchesCause = selectedCause === 'all' || c.cause === selectedCause;
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCause && matchesSearch;
  });

  return (
    <section id="campaigns" className="py-20 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Targeted Crowdfunding
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A202C] tracking-tight">
              Active Social Impact Campaigns
            </h2>
            <p className="text-base text-[#4A5568]">
              Support specific high-urgency grass-root projects across India. 100% of your contributions go directly to field execution with transparent status updates.
            </p>
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search campaigns..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2EC4B6] focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-slate-200">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCause(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                selectedCause === tab.id
                  ? 'bg-[#2EC4B6] text-white shadow-md shadow-[#2EC4B6]/20'
                  : 'bg-white text-[#4A5568] hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 3-Column Campaign Cards Grid */}
        {filteredCampaigns.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCampaigns.map((campaign) => {
              const progressPercentage = Math.min(
                100,
                Math.round((campaign.raisedAmount / campaign.targetAmount) * 100)
              );

              return (
                <div
                  key={campaign.id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  {/* Campaign Header Image */}
                  <div className="relative h-52 overflow-hidden bg-slate-100">
                    <img
                      src={campaign.image}
                      alt={campaign.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Cause Tag */}
                    <div className="absolute top-3 left-3">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold border ${campaign.causeBadgeColor} shadow-2xs backdrop-blur-md`}
                      >
                        {campaign.causeLabel}
                      </span>
                    </div>

                    {/* Tax Exempt Badge */}
                    <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-[#2EC4B6]" />
                      80G Exempt
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-[#1A202C] leading-snug group-hover:text-[#2EC4B6] transition-colors">
                        {campaign.title}
                      </h3>
                      <p className="text-xs text-[#4A5568] leading-relaxed line-clamp-3">
                        {campaign.summary}
                      </p>
                    </div>

                    {/* Progress Bar & Micro Metrics */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      
                      {/* Bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-extrabold text-[#2EC4B6]">
                            ₹{campaign.raisedAmount.toLocaleString('en-IN')}{' '}
                            <span className="text-[#4A5568] font-normal">
                              raised of ₹{campaign.targetAmount.toLocaleString('en-IN')}
                            </span>
                          </span>
                          <span className="font-extrabold text-[#1A202C]">
                            {progressPercentage}%
                          </span>
                        </div>
                        
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#2EC4B6] to-teal-400 rounded-full transition-all duration-700"
                            style={{ width: `${progressPercentage}%` }}
                          />
                        </div>
                      </div>

                      {/* Donors & Days Remaining */}
                      <div className="flex items-center justify-between text-xs text-[#4A5568] font-medium pt-1">
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          {campaign.donorsCount} Donors
                        </span>
                        <span className="flex items-center gap-1 text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60">
                          <Clock className="w-3.5 h-3.5 text-amber-600" />
                          {campaign.daysLeft} Days Left
                        </span>
                      </div>

                    </div>

                    {/* CTA Button */}
                    <button
                      onClick={() => onOpenDonate(campaign.id)}
                      className="w-full py-3 px-4 bg-[#FF6B35] hover:bg-[#E85A24] active:scale-98 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-[#FF6B35]/20 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Heart className="w-4 h-4 fill-white" />
                      <span>Donate to this Campaign</span>
                    </button>

                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
            <p className="text-slate-500 font-medium">No campaigns match your selected filter.</p>
            <button
              onClick={() => {
                setSelectedCause('all');
                setSearchQuery('');
              }}
              className="mt-3 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
