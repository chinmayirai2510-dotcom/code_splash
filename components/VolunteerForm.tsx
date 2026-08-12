'use client';

import React, { useState } from 'react';
import { Users, CheckCircle2, Award, Sparkles, Send, Download, ArrowRight, ShieldCheck } from 'lucide-react';

export const VolunteerForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    whatsappNumber: '',
    city: 'New Delhi',
    collegeOrProfession: '',
    interests: [] as string[],
    availability: '4-8 hours/week',
    statement: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [applicantId, setApplicantId] = useState('');

  const interestOptions = [
    { id: 'teaching', label: 'Project Shiksha (Weekend Teaching)' },
    { id: 'animalCare', label: 'Animal Rescue & Feeding Drives' },
    { id: 'womenEmpowerment', label: 'Menstrual Health & Vocational Workshops' },
    { id: 'eventMgmt', label: 'Event Operations & On-Ground Coordination' },
    { id: 'socialMedia', label: 'Digital Campaigning & Content Creation' },
  ];

  const handleCheckboxChange = (id: string) => {
    setFormData((prev) => {
      const exists = prev.interests.includes(id);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((item) => item !== id)
          : [...prev.interests, id],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.whatsappNumber) {
      alert('Please fill in required fields (Name, Email, WhatsApp Number)');
      return;
    }
    const generatedId = `IAV-${Math.floor(10000 + Math.random() * 90000)}`;
    setApplicantId(generatedId);
    setSubmitted(true);
  };

  return (
    <section id="volunteer" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-br from-[#1A202C] via-[#2D3748] to-[#1A202C] rounded-3xl p-6 sm:p-10 lg:p-12 text-white shadow-xl relative overflow-hidden">
          
          {/* Background Decorative Graphic */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#2EC4B6]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative z-10">
            
            {/* Left Column: Value Proposition & Volunteer Perks */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2EC4B6]/20 border border-[#2EC4B6]/40 text-[#2EC4B6] text-xs font-bold uppercase tracking-wider">
                <Users className="w-3.5 h-3.5" />
                Join 1,850+ Youth Changemakers
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Become an InAmigos Youth Volunteer or Intern
              </h2>

              <p className="text-slate-300 text-sm leading-relaxed">
                Gain real-world NGO leadership experience, verified internship certificates, letter of recommendation (LOR), and direct social impact on the ground across India.
              </p>

              {/* Benefits Checklist */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 bg-white/10 p-3 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-[#2EC4B6] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-white">Verified Certificate & LOR</h3>
                    <p className="text-xs text-slate-300">Issued by InAmigos Foundation for college & career credits.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/10 p-3 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-[#2EC4B6] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-white">Flexible Hybrid Roles</h3>
                    <p className="text-xs text-slate-300">Choose weekend ground drives or remote digital leadership tasks.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/10 p-3 rounded-xl border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-[#2EC4B6] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-white">Nationwide Youth Network</h3>
                    <p className="text-xs text-slate-300">Connect with like-minded student leaders in 18+ cities.</p>
                  </div>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="pt-4 flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-[#2EC4B6]" />
                <span>Fast 24-Hour WhatsApp Response Guarantee</span>
              </div>
            </div>

            {/* Right Column: Interactive Form or Instant Confirmation Badge */}
            <div className="lg:col-span-7 bg-white text-[#1A202C] p-6 sm:p-8 rounded-2xl shadow-xl border border-slate-100">
              
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <h3 className="text-xl font-extrabold text-[#1A202C]">
                      Youth Application Form
                    </h3>
                    <p className="text-xs text-[#4A5568]">
                      Fill out this 2-minute form to receive your onboarding details on WhatsApp.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ananya Roy"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#2EC4B6] focus:bg-white focus:outline-none"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="ananya@university.edu"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#2EC4B6] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* WhatsApp */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.whatsappNumber}
                        onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#2EC4B6] focus:bg-white focus:outline-none"
                      />
                    </div>

                    {/* City / Campus */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        City / College
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Delhi University / Indore"
                        value={formData.collegeOrProfession}
                        onChange={(e) => setFormData({ ...formData, collegeOrProfession: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#2EC4B6] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Areas of Interest Checkboxes */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Select Causes You Want to Support (Multiple allowed):
                    </label>
                    <div className="space-y-2">
                      {interestOptions.map((opt) => (
                        <label
                          key={opt.id}
                          className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-50 hover:bg-[#2EC4B6]/10 border border-slate-200 cursor-pointer text-xs font-medium text-slate-700 transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={formData.interests.includes(opt.id)}
                            onChange={() => handleCheckboxChange(opt.id)}
                            className="w-4 h-4 text-[#2EC4B6] rounded border-slate-300 focus:ring-[#2EC4B6]"
                          />
                          <span>{opt.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Availability */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Weekly Time Commitment
                    </label>
                    <select
                      value={formData.availability}
                      onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#2EC4B6] focus:bg-white focus:outline-none"
                    >
                      <option value="2-4 hours/week">2-4 hours / week (Weekend Drives)</option>
                      <option value="4-8 hours/week">4-8 hours / week (Standard Volunteer)</option>
                      <option value="10+ hours/week">10+ hours / week (Core Internship Role)</option>
                    </select>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 bg-[#2EC4B6] hover:bg-[#26A99D] active:scale-98 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-[#2EC4B6]/25 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Volunteer Application & Get Digital ID</span>
                  </button>
                </form>
              ) : (
                /* Confirmation State & Digital ID Badge Preview */
                <div className="text-center py-6 space-y-6">
                  <div className="w-16 h-16 bg-[#2EC4B6]/10 text-[#2EC4B6] rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#2EC4B6]/10 text-[#2EC4B6] border border-[#2EC4B6]/30 text-xs font-bold rounded-full">
                      Application Received!
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#1A202C]">
                      Welcome to InAmigos, {formData.fullName}!
                    </h3>
                    <p className="text-xs text-[#4A5568] max-w-md mx-auto leading-relaxed">
                      Our volunteer coordination team will contact you at <strong className="text-slate-800">{formData.whatsappNumber}</strong> within 24 hours to schedule your introductory briefing.
                    </p>
                  </div>

                  {/* Simulated Digital Volunteer ID Card */}
                  <div className="max-w-sm mx-auto bg-gradient-to-br from-[#1A202C] via-[#2D3748] to-[#1A202C] text-white p-5 rounded-2xl border-2 border-[#2EC4B6] shadow-xl text-left space-y-3 relative overflow-hidden">
                    <div className="flex justify-between items-start border-b border-slate-700 pb-3">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-[#2EC4B6] tracking-wider">InAmigos Foundation</p>
                        <p className="text-sm font-extrabold text-white">Youth Changemaker Pass</p>
                      </div>
                      <span className="text-[10px] bg-[#2EC4B6]/20 text-[#2EC4B6] px-2 py-0.5 rounded border border-[#2EC4B6]/40 font-mono font-bold">
                        {applicantId}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <p className="text-lg font-bold text-white">{formData.fullName}</p>
                      <p className="text-xs text-slate-300">{formData.collegeOrProfession || 'Youth Volunteer'}</p>
                      <p className="text-[11px] text-[#2EC4B6] font-medium">
                        Commitment: {formData.availability}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-700/80 flex justify-between items-center text-[10px] text-slate-400">
                      <span>Status: Onboarding Verified</span>
                      <span className="text-[#2EC4B6] font-bold">www.inamigosfoundation.org.in</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                    <button
                      onClick={() => alert(`Simulated Download for ID Badge ${applicantId}`)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors"
                    >
                      <Download className="w-4 h-4" /> Download ID Pass PDF
                    </button>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors"
                    >
                      Edit Application
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
