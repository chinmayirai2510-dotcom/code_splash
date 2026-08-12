'use client';

import React, { useState } from 'react';
import { CAMPAIGNS } from '@/lib/data';
import { X, Heart, ShieldCheck, Check, CreditCard, QrCode, Download, ArrowRight, Sparkles } from 'lucide-react';

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCampaignId?: string;
}

export const DonateModal: React.FC<DonateModalProps> = ({ isOpen, onClose, initialCampaignId }) => {
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(
    initialCampaignId || CAMPAIGNS[0].id
  );
  const [amount, setAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [panNumber, setPanNumber] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [step, setStep] = useState<'details' | 'success'>('details');
  const [receiptNumber, setReceiptNumber] = useState<string>('');

  if (!isOpen) return null;

  const selectedCampaign = CAMPAIGNS.find((c) => c.id === selectedCampaignId) || CAMPAIGNS[0];
  const finalAmount = customAmount ? Number(customAmount) : amount;
  const estimatedTaxSave = Math.floor(finalAmount * 0.5 * 0.3); // 80G benefit estimation

  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName || !donorEmail) {
      alert('Please fill in your Name and Email for 80G Tax Receipt generation');
      return;
    }
    const generatedReceipt = `80G-IAF-${Math.floor(100000 + Math.random() * 900000)}`;
    setReceiptNumber(generatedReceipt);
    setStep('success');
  };

  const handleReset = () => {
    setStep('details');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#1A202C] via-[#2D3748] to-[#1A202C] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#2EC4B6]/20 flex items-center justify-center">
              <Heart className="w-4 h-4 fill-[#2EC4B6]" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Make a Tax-Exempt Donation</h3>
              <p className="text-xs text-[#2EC4B6]">InAmigos Foundation • 80G Certified NGO</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          {step === 'details' ? (
            <form onSubmit={handleDonateSubmit} className="space-y-4">
              
              {/* Select Campaign */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Choose Cause / Campaign:
                </label>
                <select
                  value={selectedCampaignId}
                  onChange={(e) => setSelectedCampaignId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#2EC4B6] focus:outline-none"
                >
                  {CAMPAIGNS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title} ({c.causeLabel})
                    </option>
                  ))}
                </select>
              </div>

              {/* Amount Presets */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Select Donation Amount (INR):
                </label>
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {[250, 500, 1000, 2500].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setAmount(preset);
                        setCustomAmount('');
                      }}
                      className={`py-2 rounded-xl text-xs font-bold transition-all ${
                        amount === preset && !customAmount
                          ? 'bg-[#2EC4B6] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      ₹{preset.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <input
                  type="number"
                  placeholder="Or enter custom amount in ₹"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#2EC4B6] focus:outline-none"
                />
              </div>

              {/* Donor Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikram Malhotra"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#2EC4B6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email (For 80G Receipt) *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="vikram@example.com"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#2EC4B6] focus:outline-none"
                  />
                </div>
              </div>

              {/* PAN Number for Tax Benefit */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  PAN Card Number (Optional - required for 80G Tax Exemption)
                </label>
                <input
                  type="text"
                  placeholder="ABCDE1234F"
                  value={panNumber}
                  onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl uppercase font-mono focus:ring-2 focus:ring-[#2EC4B6] focus:outline-none"
                />
              </div>

              {/* Payment Methods */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Payment Mode:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 ${
                      paymentMethod === 'upi'
                        ? 'border-[#2EC4B6] bg-[#2EC4B6]/10 text-[#2EC4B6]'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <QrCode className="w-4 h-4" />
                    <span>UPI / GPay / QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 ${
                      paymentMethod === 'card'
                        ? 'border-[#2EC4B6] bg-[#2EC4B6]/10 text-[#2EC4B6]'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Credit / Debit Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 ${
                      paymentMethod === 'netbanking'
                        ? 'border-[#2EC4B6] bg-[#2EC4B6]/10 text-[#2EC4B6]'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>NetBanking</span>
                  </button>
                </div>
              </div>

              {/* 80G Benefit Summary Box */}
              <div className="bg-[#2EC4B6]/10 border border-[#2EC4B6]/30 p-3 rounded-xl flex items-center justify-between text-xs text-[#2EC4B6]">
                <span className="font-medium flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#2EC4B6]" />
                  Section 80G Tax Savings:
                </span>
                <span className="font-extrabold text-sm">~₹{estimatedTaxSave}</span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3.5 px-4 bg-[#FF6B35] hover:bg-[#E85A24] active:scale-98 text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Complete ₹{finalAmount.toLocaleString('en-IN')} Donation</span>
              </button>
            </form>
          ) : (
            /* Success & Instant 80G Tax Receipt State */
            <div className="text-center py-4 space-y-5">
              <div className="w-16 h-16 bg-[#2EC4B6]/10 text-[#2EC4B6] rounded-full flex items-center justify-center mx-auto shadow-md">
                <Check className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-extrabold text-[#1A202C]">
                  Thank You, {donorName}!
                </h3>
                <p className="text-xs text-[#4A5568]">
                  Your donation of <strong className="text-slate-900">₹{finalAmount.toLocaleString('en-IN')}</strong> to{' '}
                  <span className="text-[#2EC4B6] font-semibold">{selectedCampaign.title}</span> has been processed successfully!
                </p>
              </div>

              {/* Tax Receipt Card */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left space-y-2 text-xs">
                <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                  <span className="font-bold text-slate-800">80G Donation Receipt</span>
                  <span className="font-mono text-[#2EC4B6] font-bold">{receiptNumber}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-slate-600">
                  <div>
                    <p className="text-[10px] text-slate-400">DONOR NAME</p>
                    <p className="font-semibold text-slate-800">{donorName}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">PAN NUMBER</p>
                    <p className="font-mono text-slate-800">{panNumber || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">AMOUNT PAID</p>
                    <p className="font-bold text-[#2EC4B6]">₹{finalAmount.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">TAX DEDUCTION (80G)</p>
                    <p className="font-bold text-slate-800">50% Exempt</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 text-[10px] text-slate-400">
                  Receipt dispatched to {donorEmail}. InAmigos Foundation Reg. No. 80G/2022/IN.
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <button
                  onClick={() => alert(`Simulated Receipt PDF Download for ${receiptNumber}`)}
                  className="flex-1 py-2.5 px-4 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Download className="w-4 h-4" /> Download 80G Receipt PDF
                </button>
                <button
                  onClick={handleReset}
                  className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
