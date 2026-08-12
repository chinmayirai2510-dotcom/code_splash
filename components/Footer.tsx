'use client';

import React from 'react';
import { Heart, ShieldCheck, Mail, Phone, Globe, MapPin, ArrowUpRight, Github, Twitter, Instagram, Linkedin } from 'lucide-react';

interface FooterProps {
  onOpenDonate: () => void;
  onOpenFigmaSpecs: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDonate, onOpenFigmaSpecs }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1 & 2: Brand & NGO Credentials */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#2EC4B6] text-white font-extrabold text-xl flex items-center justify-center shadow-md shadow-[#2EC4B6]/20">
                iA
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                InAmigos Foundation
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              InAmigos Foundation is a youth-driven Section 8 (80G certified) Non-Profit Organization driving grass-root impact across Education, Animal Welfare, Women Empowerment, and Community Development in India.
            </p>

            <div className="pt-2 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#2EC4B6] font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#2EC4B6]" />
                <span>80G Tax Exemption Certified • 100% Tax Deductible</span>
              </div>
              <p className="text-slate-500">Reg. No: 80G/2022/IN | NITI Aayog Darpan Compliant</p>
            </div>
          </div>

          {/* Col 3: Causes & Impact */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Impact Areas</h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#campaigns" className="hover:text-[#2EC4B6] transition-colors">Project Shiksha (Education)</a></li>
              <li><a href="#campaigns" className="hover:text-[#2EC4B6] transition-colors">Paws of Hope (Animal Care)</a></li>
              <li><a href="#campaigns" className="hover:text-[#2EC4B6] transition-colors">Nari Shakti (Women Health)</a></li>
              <li><a href="#campaigns" className="hover:text-[#2EC4B6] transition-colors">Gramin Relief (Community)</a></li>
            </ul>
          </div>

          {/* Col 4: Quick Links & Figma */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Organization</h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#impact" className="hover:text-[#2EC4B6] transition-colors">Live Impact Showcase</a></li>
              <li><a href="#volunteer" className="hover:text-[#2EC4B6] transition-colors">Youth Volunteer Application</a></li>
              <li><a href="#testimonials" className="hover:text-[#2EC4B6] transition-colors">Beneficiary Testimonials</a></li>
              <li>
                <button
                  onClick={onOpenFigmaSpecs}
                  className="text-purple-400 hover:text-purple-300 font-bold flex items-center gap-1 transition-colors"
                >
                  Figma Design Specs <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact & Official Website */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Contact & Connect</h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#2EC4B6] shrink-0" />
                <a href="http://www.inamigosfoundation.org.in" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  www.inamigosfoundation.org.in
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#2EC4B6] shrink-0" />
                <span>contact@inamigosfoundation.org.in</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#2EC4B6] shrink-0" />
                <span>Headquarters: New Delhi & Indore, India</span>
              </li>
            </ul>

            <button
              onClick={onOpenDonate}
              className="w-full mt-2 py-2.5 px-4 bg-[#FF6B35] hover:bg-[#E85A24] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md"
            >
              <Heart className="w-3.5 h-3.5 fill-white" />
              <span>Donate Now</span>
            </button>
          </div>

        </div>

        {/* Bottom Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} InAmigos Foundation. All Rights Reserved. Built for Social Impact.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>80G Tax Terms</span>
            <span>•</span>
            <span>FCRA Compliance</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
