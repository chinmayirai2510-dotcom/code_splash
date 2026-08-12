'use client';

import React, { useState } from 'react';
import { COLOR_PALETTE_SPECS, TYPOGRAPHY_SPECS, FIGMA_STICKY_NOTES, ASCII_DESKTOP_WIREFRAME } from '@/lib/data';
import { X, Layers, Copy, Check, Type, Palette, Layout, StickyNote, FileText, Code2, Sparkles } from 'lucide-react';

interface FigmaInspectorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FigmaInspectorDrawer: React.FC<FigmaInspectorDrawerProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'colors' | 'blueprint' | 'sticky' | 'ascii'>('colors');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedAscii, setCopiedAscii] = useState(false);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, type: 'hex' | 'ascii') => {
    navigator.clipboard.writeText(text);
    if (type === 'hex') {
      setCopiedHex(text);
      setTimeout(() => setCopiedHex(null), 2000);
    } else {
      setCopiedAscii(true);
      setTimeout(() => setCopiedAscii(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-4xl bg-white h-full shadow-2xl flex flex-col overflow-hidden border-l border-slate-200">
        
        {/* Drawer Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold shadow-md">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-extrabold text-lg text-white">Figma Design Blueprint & Specs</h2>
                <span className="text-[10px] font-bold bg-purple-500/20 text-purple-300 border border-purple-400/30 px-2 py-0.5 rounded-full">
                  Design System V1.0
                </span>
              </div>
              <p className="text-xs text-slate-400">
                InAmigos Foundation NGO • Figma Desktop Canvas (1440px)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="bg-slate-100 p-2 border-b border-slate-200 flex items-center gap-1 overflow-x-auto text-xs font-bold">
          <button
            onClick={() => setActiveTab('colors')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'colors'
                ? 'bg-white text-purple-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Palette className="w-4 h-4 text-purple-600" />
            <span>1. Colors & Typography</span>
          </button>

          <button
            onClick={() => setActiveTab('blueprint')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'blueprint'
                ? 'bg-white text-purple-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layout className="w-4 h-4 text-purple-600" />
            <span>2. 5-Section Figma Blueprint</span>
          </button>

          <button
            onClick={() => setActiveTab('sticky')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'sticky'
                ? 'bg-white text-purple-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <StickyNote className="w-4 h-4 text-amber-600" />
            <span>3. Sticky Annotations</span>
          </button>

          <button
            onClick={() => setActiveTab('ascii')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'ascii'
                ? 'bg-white text-purple-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Code2 className="w-4 h-4 text-emerald-600" />
            <span>4. Visual ASCII Wireframe</span>
          </button>
        </div>

        {/* Drawer Body Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-slate-50">
          
          {/* TAB 1: COLOR PALETTE & TYPOGRAPHY SPECIFICATION */}
          {activeTab === 'colors' && (
            <div className="space-y-8 animate-fade-in">
              
              {/* Colors Grid */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Palette className="w-5 h-5 text-purple-600" />
                      Color Palette Specifications (Tailored for Youth NGO)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Click any swatch to copy its Hex code directly for Figma paste.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(COLOR_PALETTE_SPECS).map(([key, item]) => (
                    <div
                      key={key}
                      onClick={() => copyToClipboard(item.hex, 'hex')}
                      className="bg-white rounded-xl p-3.5 border border-slate-200 shadow-2xs hover:border-purple-400 hover:shadow-md transition-all cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-12 h-12 rounded-lg border border-slate-200 shadow-inner flex items-center justify-center shrink-0"
                          style={{ backgroundColor: item.hex }}
                        >
                          {copiedHex === item.hex && (
                            <Check className="w-5 h-5 text-white drop-shadow-md" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs text-slate-900 truncate">
                              {item.name}
                            </span>
                            <span className="text-[10px] font-mono font-bold text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded border border-purple-200">
                              {item.hex}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {item.usage}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Typography Specification */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Type className="w-5 h-5 text-purple-600" />
                      Typography Hierarchy Scale (Google Fonts: Plus Jakarta Sans)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Available natively in Figma Google Fonts library.
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-slate-100 text-xs">
                  {TYPOGRAPHY_SPECS.scales.map((s, idx) => (
                    <div key={idx} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                          {s.figmaToken}
                        </span>
                        <span className="font-bold text-slate-800">{s.level}</span>
                      </div>
                      <div className="flex items-center gap-4 text-slate-600 font-mono text-[11px]">
                        <span>Size: <strong className="text-slate-900">{s.size}</strong></span>
                        <span>Weight: <strong className="text-slate-900">{s.weight}</strong></span>
                        <span>Line Height: <strong className="text-slate-900">{s.lineHeight}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: SECTION-BY-SECTION FIGMA LAYOUT BLUEPRINT */}
          {activeTab === 'blueprint' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-slate-200 pb-2">
                <h3 className="text-lg font-bold text-slate-900">
                  5 Essential NGO Features • Figma Layout Blueprint
                </h3>
                <p className="text-xs text-slate-500">
                  Copy, component requirements, and auto-layout setup for each frame in Figma.
                </p>
              </div>

              {/* Feature 1 */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  <span className="font-extrabold text-sm text-[#059669]">
                    Feature 1: Hero Banner & Immediate Dual CTA
                  </span>
                  <span className="text-[10px] font-bold uppercase bg-[#059669] text-white px-2 py-0.5 rounded">
                    Above The Fold
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">EXACT COPY</p>
                    <p className="text-slate-600"><strong>Headline:</strong> Empowering Youth. Transforming Lives. Saving Communities.</p>
                    <p className="text-slate-600 mt-1"><strong>CTA 1:</strong> Donate to a Cause (High Conversion Coral #FF5722)</p>
                    <p className="text-slate-600 mt-1"><strong>CTA 2:</strong> Become a Youth Volunteer (Emerald Outline #059669)</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">UI COMPONENTS NEEDED</p>
                    <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                      <li>Pill Badge (80G Tax Exempted)</li>
                      <li>Primary Solid Button</li>
                      <li>Secondary Border Button</li>
                      <li>3 Quick Impact Cards</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">FIGMA AUTO-LAYOUT</p>
                    <p className="text-slate-600">
                      <strong>Structure:</strong> 2-Column Split Layout (12-Col Grid, 7:5 ratio), Gap: 32px, Vertical Padding: 96px, Padding X: 80px.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between bg-amber-50 p-2.5 rounded-xl border border-amber-200">
                  <span className="font-extrabold text-sm text-amber-900">
                    Feature 2: Live Impact Showcase (Metrics & Counters)
                  </span>
                  <span className="text-[10px] font-bold uppercase bg-amber-500 text-slate-950 px-2 py-0.5 rounded">
                    Social Proof
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">EXACT COPY</p>
                    <p className="text-slate-600"><strong>H2:</strong> Measurable Change Across India</p>
                    <p className="text-slate-600 mt-1"><strong>Metrics:</strong> 50k+ Lives Impacted | 14.2k+ Animals Fed | 3.8k+ Girls Educated | 1.8k+ Youth Volunteers</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">UI COMPONENTS NEEDED</p>
                    <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                      <li>4 Metric Counter Cards</li>
                      <li>Interactive Slider Control</li>
                      <li>Outcome Allocation Rows</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">FIGMA AUTO-LAYOUT</p>
                    <p className="text-slate-600">
                      <strong>Structure:</strong> 4-Column Grid (Gap: 24px) followed by a full-width dark callout card with internal 2-column split.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between bg-sky-50 p-2.5 rounded-xl border border-sky-200">
                  <span className="font-extrabold text-sm text-sky-900">
                    Feature 3: Active Campaigns Grid (Targeted Crowdfunding Cards)
                  </span>
                  <span className="text-[10px] font-bold uppercase bg-sky-600 text-white px-2 py-0.5 rounded">
                    Crowdfunding
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">EXACT COPY</p>
                    <p className="text-slate-600"><strong>H2:</strong> Active Social Impact Campaigns</p>
                    <p className="text-slate-600 mt-1"><strong>Card CTAs:</strong> Donate to this Campaign</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">UI COMPONENTS NEEDED</p>
                    <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                      <li>Category Filter Chips</li>
                      <li>Progress Bar Track & Fill</li>
                      <li>Donor Count & Time Badges</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">FIGMA AUTO-LAYOUT</p>
                    <p className="text-slate-600">
                      <strong>Structure:</strong> 3-Column Grid, Vertical Stack inside cards (Fill Container), Image aspect ratio 16:9.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  <span className="font-extrabold text-sm text-[#059669]">
                    Feature 4: Youth Volunteer / Internship Application Form
                  </span>
                  <span className="text-[10px] font-bold uppercase bg-[#059669] text-white px-2 py-0.5 rounded">
                    Lead Gen
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">EXACT COPY</p>
                    <p className="text-slate-600"><strong>H2:</strong> Become an InAmigos Youth Volunteer or Intern</p>
                    <p className="text-slate-600 mt-1"><strong>Button:</strong> Submit Volunteer Application & Get Digital ID</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">UI COMPONENTS NEEDED</p>
                    <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                      <li>Text Inputs (Name, Email, WhatsApp)</li>
                      <li>Checkbox Group (Interest Areas)</li>
                      <li>Dropdown (Time Commitment)</li>
                      <li>Digital ID Badge Preview</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">FIGMA AUTO-LAYOUT</p>
                    <p className="text-slate-600">
                      <strong>Structure:</strong> 2-Column Container inside a dark rounded frame (5:7 ratio), Padding: 48px, Gap: 32px.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 5 */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between bg-pink-50 p-2.5 rounded-xl border border-pink-200">
                  <span className="font-extrabold text-sm text-pink-900">
                    Feature 5: Social Proof & Beneficiary/Volunteer Testimonials
                  </span>
                  <span className="text-[10px] font-bold uppercase bg-pink-600 text-white px-2 py-0.5 rounded">
                    Trust
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">EXACT COPY</p>
                    <p className="text-slate-600"><strong>H2:</strong> Voices of Impact & Trust</p>
                    <p className="text-slate-600 mt-1"><strong>Subtext:</strong> Real stories from our youth leaders on the ground...</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">UI COMPONENTS NEEDED</p>
                    <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                      <li>Quote Cards with Star Rating</li>
                      <li>User Avatar & Location Tag</li>
                      <li>Verified Impact Highlight Pill</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 mb-1">FIGMA AUTO-LAYOUT</p>
                    <p className="text-slate-600">
                      <strong>Structure:</strong> 3-Column Grid (Gap: 24px), Vertical Stack, Alignment: Top Left.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: FIGMA STICKY NOTE ANNOTATIONS */}
          {activeTab === 'sticky' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-slate-200 pb-2">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <StickyNote className="w-5 h-5 text-amber-600" />
                  5 Figma Sticky Note Annotations for Stakeholders
                </h3>
                <p className="text-xs text-slate-500">
                  Place these sticky notes next to their corresponding section frames on your Figma canvas to explain conversion & trust mechanics.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FIGMA_STICKY_NOTES.map((note, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl shadow-md border space-y-3 transform hover:-translate-y-1 transition-transform"
                    style={{ backgroundColor: note.color, borderColor: `${note.textColor}40`, color: note.textColor }}
                  >
                    <div className="flex justify-between items-center border-b pb-2" style={{ borderColor: `${note.textColor}30` }}>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider">
                        {note.section}
                      </span>
                      <StickyNote className="w-4 h-4 opacity-70" />
                    </div>
                    <h4 className="font-extrabold text-base">{note.title}</h4>
                    <p className="text-xs leading-relaxed font-medium">
                      • {note.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: VISUAL ASCII WIREFRAME */}
          {activeTab === 'ascii' && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-emerald-600" />
                    Full Desktop Layout Wireframe (1440px ASCII Blueprint)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Exact spatial reference for aligning frames and auto-layout containers in Figma.
                  </p>
                </div>

                <button
                  onClick={() => copyToClipboard(ASCII_DESKTOP_WIREFRAME, 'ascii')}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors"
                >
                  {copiedAscii ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedAscii ? 'Copied ASCII Diagram!' : 'Copy ASCII Wireframe'}</span>
                </button>
              </div>

              <div className="bg-slate-950 text-emerald-400 p-4 sm:p-6 rounded-2xl font-mono text-[10px] sm:text-xs overflow-x-auto leading-tight shadow-2xl border border-slate-800">
                <pre>{ASCII_DESKTOP_WIREFRAME}</pre>
              </div>
            </div>
          )}

        </div>

        {/* Drawer Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex justify-between items-center text-xs text-slate-600">
          <span>InAmigos Foundation • www.inamigosfoundation.org.in</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-colors"
          >
            Close Blueprint Inspector
          </button>
        </div>

      </div>
    </div>
  );
};
