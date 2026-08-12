'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { ImpactMetrics } from '@/components/ImpactMetrics';
import { CampaignsGrid } from '@/components/CampaignsGrid';
import { VolunteerForm } from '@/components/VolunteerForm';
import { Testimonials } from '@/components/Testimonials';
import { DonateModal } from '@/components/DonateModal';
import { FigmaInspectorDrawer } from '@/components/FigmaInspectorDrawer';
import { Footer } from '@/components/Footer';

export default function Home() {
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | undefined>(undefined);
  const [figmaSpecsOpen, setFigmaSpecsOpen] = useState(false);

  const handleOpenDonate = (campaignId?: string) => {
    setSelectedCampaignId(campaignId);
    setDonateModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] font-sans antialiased text-[#0F172A]">
      
      {/* Navigation Header */}
      <Navbar
        onOpenDonate={handleOpenDonate}
        onOpenFigmaSpecs={() => setFigmaSpecsOpen(true)}
      />

      {/* Main Page Sections */}
      <main className="flex-1">
        
        {/* Feature 1: Hero Banner & Immediate Dual CTA */}
        <HeroSection onOpenDonate={handleOpenDonate} />

        {/* Feature 2: Live Impact Showcase (Metrics & Counters) */}
        <ImpactMetrics onOpenDonate={handleOpenDonate} />

        {/* Feature 3: Active Campaigns Grid (Targeted Crowdfunding) */}
        <CampaignsGrid onOpenDonate={handleOpenDonate} />

        {/* Feature 4: Youth Volunteer / Internship Application Form */}
        <VolunteerForm />

        {/* Feature 5: Social Proof & Testimonials */}
        <Testimonials />

      </main>

      {/* Footer */}
      <Footer
        onOpenDonate={() => handleOpenDonate()}
        onOpenFigmaSpecs={() => setFigmaSpecsOpen(true)}
      />

      {/* High-Conversion Donation Modal */}
      <DonateModal
        isOpen={donateModalOpen}
        onClose={() => setDonateModalOpen(false)}
        initialCampaignId={selectedCampaignId}
      />

      {/* Figma Design Blueprint & Specifications Drawer */}
      <FigmaInspectorDrawer
        isOpen={figmaSpecsOpen}
        onClose={() => setFigmaSpecsOpen(false)}
      />

    </div>
  );
}
