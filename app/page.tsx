'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { Navbar } from '@/components/Navbar';
import { BottomNav } from '@/components/BottomNav';
import { ToastContainer } from '@/components/Toast';
import { DashboardView } from '@/components/DashboardView';
import { SearchSection } from '@/components/SearchSection';
import { LeadsView } from '@/components/LeadsView';
import { HistoryView } from '@/components/HistoryView';
import { SettingsView } from '@/components/SettingsView';
import { DeveloperSelectorModal } from '@/components/DeveloperSelectorModal';
import { EmailComposerModal } from '@/components/EmailComposerModal';
import { BusinessDetailsModal } from '@/components/BusinessDetailsModal';
import { AiOutreachModal } from '@/components/AiOutreachModal';
import { Business, ToastMessage } from '@/lib/types';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'search' | 'leads' | 'history' | 'settings'>('dashboard');

  // Search parameters for passing to search view when "Search Again" is clicked
  const [searchPreLocation, setSearchPreLocation] = useState('Muzaffarpur, Bihar');
  const [searchPreType, setSearchPreType] = useState('Restaurant');

  // Modals state
  const [devSelectorOpen, setDevSelectorOpen] = useState(false);
  const [selectedBizForWhatsApp, setSelectedBizForWhatsApp] = useState<Business | null>(null);

  const [emailComposerOpen, setEmailComposerOpen] = useState(false);
  const [selectedBizForEmail, setSelectedBizForEmail] = useState<Business | null>(null);

  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedBizForDetails, setSelectedBizForDetails] = useState<Business | null>(null);

  const [aiOutreachModalOpen, setAiOutreachModalOpen] = useState(false);
  const [selectedBizForAiOutreach, setSelectedBizForAiOutreach] = useState<Business | null>(null);

  // Toast System
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const handleShowToast = (
    title: string,
    description?: string,
    type: 'success' | 'error' | 'warning' | 'info' = 'success'
  ) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
    setToasts((prev) => [...prev, { id, title, description, type }]);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Open WhatsApp Developer Selector
  const handleOpenWhatsApp = (business?: Business | null) => {
    setSelectedBizForWhatsApp(business || null);
    setDevSelectorOpen(true);
  };

  // Open Email Composer
  const handleOpenEmail = (business?: Business | null) => {
    setSelectedBizForEmail(business || null);
    setEmailComposerOpen(true);
  };

  // Open Business Details
  const handleOpenDetails = (business: Business) => {
    setSelectedBizForDetails(business);
    setDetailsModalOpen(true);
  };

  // Open AI Outreach
  const handleOpenAiOutreach = (business?: Business | null) => {
    setSelectedBizForAiOutreach(business || null);
    setAiOutreachModalOpen(true);
  };

  // Trigger search again from history
  const handleSearchAgain = (location: string, businessType: string) => {
    setSearchPreLocation(location);
    setSearchPreType(businessType);
    setActiveTab('search');
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white flex flex-col font-sans relative overflow-x-hidden selection:bg-purple-600 selection:text-white">
      {/* Animated Background Layer */}
      <AnimatedBackground />

      {/* Global Toast Container */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />

      {/* Top Header Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} isDemoMode={true} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-24 md:pb-12 z-10">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <DashboardView
                onFindClientsClick={() => setActiveTab('search')}
                onViewLeadsClick={() => setActiveTab('leads')}
                onOpenWhatsApp={handleOpenWhatsApp}
              />
            </motion.div>
          )}

          {activeTab === 'search' && (
            <motion.div
              key="search"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <SearchSection
                initialLocation={searchPreLocation}
                initialType={searchPreType}
                onOpenWhatsApp={handleOpenWhatsApp}
                onOpenEmail={handleOpenEmail}
                onOpenDetails={handleOpenDetails}
                onShowToast={handleShowToast}
              />
            </motion.div>
          )}

          {activeTab === 'leads' && (
            <motion.div
              key="leads"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <LeadsView
                onOpenWhatsApp={handleOpenWhatsApp}
                onOpenEmail={handleOpenEmail}
                onOpenDetails={handleOpenDetails}
                onShowToast={handleShowToast}
              />
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <HistoryView onSearchAgain={handleSearchAgain} onShowToast={handleShowToast} />
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <SettingsView onShowToast={handleShowToast} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Mobile Bottom Fixed Navigation Bar */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* MODALS */}
      {/* 1. Developer Selector Modal for WhatsApp */}
      <DeveloperSelectorModal
        isOpen={devSelectorOpen}
        onClose={() => setDevSelectorOpen(false)}
        business={selectedBizForWhatsApp}
      />

      {/* 2. Email Composer Modal */}
      <EmailComposerModal
        isOpen={emailComposerOpen}
        onClose={() => setEmailComposerOpen(false)}
        business={selectedBizForEmail}
        onShowToast={handleShowToast}
      />

      {/* 3. Business Details Modal */}
      <BusinessDetailsModal
        isOpen={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        business={selectedBizForDetails}
        onOpenWhatsApp={handleOpenWhatsApp}
        onOpenEmail={handleOpenEmail}
        onOpenAiOutreach={handleOpenAiOutreach}
        onShowToast={handleShowToast}
      />

      {/* 4. AI Outreach Modal */}
      <AiOutreachModal
        isOpen={aiOutreachModalOpen}
        onClose={() => setAiOutreachModalOpen(false)}
        business={selectedBizForAiOutreach}
        onOpenWhatsApp={handleOpenWhatsApp}
        onShowToast={handleShowToast}
      />
    </div>
  );
}
