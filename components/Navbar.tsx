'use client';

import React, { useState, useEffect } from 'react';
import { Heart, Users, Sparkles, Layers, ShieldCheck, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenDonate: (causeId?: string) => void;
  onOpenFigmaSpecs: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDonate, onOpenFigmaSpecs }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Live Impact', href: '#impact' },
    { name: 'Active Campaigns', href: '#campaigns' },
    { name: 'Volunteer / Intern', href: '#volunteer' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-slate-100'
          : 'bg-white/80 backdrop-blur-sm py-4 border-b border-slate-200/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & NGO Identity Badge */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#2EC4B6] flex items-center justify-center text-white font-extrabold text-xl shadow-md shadow-[#2EC4B6]/20 group-hover:scale-105 transition-transform">
              iA
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-[#1A202C] group-hover:text-[#2EC4B6] transition-colors">
                  InAmigos<span className="text-[#2EC4B6]">.</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-[#2EC4B6]/10 text-[#2EC4B6] border border-[#2EC4B6]/30 px-2 py-0.5 rounded-full">
                  <ShieldCheck className="w-3 h-3" />
                  Youth NGO
                </span>
              </div>
              <p className="text-xs text-[#4A5568] hidden md:block">InAmigos Foundation • Registered NGO</p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-6 text-sm font-semibold text-[#1A202C]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-2 rounded-lg hover:text-[#2EC4B6] hover:bg-[#2EC4B6]/10 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Figma Blueprint Spec Inspector Button */}
            <button
              onClick={onOpenFigmaSpecs}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-[#1A202C] bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-all shadow-xs"
              title="View Figma Design Blueprint & Specifications"
            >
              <Layers className="w-4 h-4 text-purple-600" />
              <span className="hidden sm:inline">Figma Specs</span>
              <span className="sm:hidden">Specs</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-600"></span>
              </span>
            </button>

            {/* Secondary Dual CTA: Volunteer */}
            <a
              href="#volunteer"
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-[#2EC4B6] border-2 border-[#2EC4B6] hover:bg-[#2EC4B6] hover:text-white rounded-lg transition-all"
            >
              <Users className="w-4 h-4" />
              Join Volunteer
            </a>

            {/* Primary Dual CTA: Donate Now (High Conversion Clean Orange) */}
            <button
              onClick={() => onOpenDonate()}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-[#FF6B35] hover:bg-[#E85A24] active:scale-95 rounded-lg shadow-md shadow-[#FF6B35]/25 transition-all"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Donate Now</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-2 font-medium text-slate-800">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md hover:bg-[#2EC4B6]/10 hover:text-[#2EC4B6]"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <a
              href="#volunteer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-[#2EC4B6] border border-[#2EC4B6] rounded-lg"
            >
              <Users className="w-4 h-4" /> Join as Volunteer / Intern
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDonate();
              }}
              className="flex items-center justify-center gap-2 py-2.5 text-sm font-bold text-white bg-[#FF6B35] rounded-lg shadow-sm"
            >
              <Heart className="w-4 h-4 fill-white" /> Donate Now (80G Tax Benefit)
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
