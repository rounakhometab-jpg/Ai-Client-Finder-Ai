'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageSquare, Check, Sparkles } from 'lucide-react';
import { DEVELOPERS } from '@/lib/constants';
import { Business } from '@/lib/types';

interface DeveloperSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  business?: Business | null;
  onSelectDeveloper?: (devKey: 'vikram' | 'rounak') => void;
}

export const DeveloperSelectorModal: React.FC<DeveloperSelectorModalProps> = ({
  isOpen,
  onClose,
  business,
  onSelectDeveloper,
}) => {
  if (!isOpen) return null;

  const handleChooseDeveloper = (devKey: 'vikram' | 'rounak') => {
    const dev = DEVELOPERS[devKey];

    let messageText = '';

    if (business) {
      // Dynamic message personalized for selected business and developer
      messageText =
        `Hello ${dev.name} 👋\n\n` +
        `I came across your AI Client Finder while looking for website development services.\n\n` +
        `I’m interested in creating a professional website for my business, ${business.name}, in ${business.address || 'my area'}.\n\n` +
        `Could you please share some details about your website development services, pricing and available packages?\n\n` +
        `Thank you! 😊`;
    } else {
      // Standard developer message
      messageText =
        `Hello ${dev.name} 👋\n\n` +
        `I came across your AI Client Finder and wanted to get in touch regarding website development.\n\n` +
        `I’m interested in creating a professional, modern and mobile-friendly website for my business.\n\n` +
        `Could you please share some details about your website development services, pricing and available packages?\n\n` +
        `Thank you! 😊`;
    }

    const encoded = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${dev.rawPhone}?text=${encoded}`;

    if (onSelectDeveloper) {
      onSelectDeveloper(devKey);
    }

    // Open WhatsApp in new tab safely
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md">
        {/* Backdrop click to dismiss */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0"
        />

        {/* Modal / Mobile Bottom Sheet Card */}
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          className="relative w-full max-w-lg bg-[#111119] border border-purple-500/20 rounded-t-3xl sm:rounded-3xl p-6 shadow-[0_0_50px_rgba(139,92,246,0.3)] z-10 overflow-hidden"
        >
          {/* Top Decorative Glow */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-24 bg-purple-600/30 blur-2xl rounded-full pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="mb-6 pr-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-[#A78BFA] text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#A78BFA]" />
              WHATSAPP CONTACT SELECTOR
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Who would you like to contact?
            </h2>
            <p className="text-sm text-[#9696A6] mt-1">
              Choose a web developer to continue on WhatsApp.
            </p>

            {business && (
              <div className="mt-3 p-2.5 rounded-xl bg-purple-950/40 border border-purple-500/20 text-xs text-purple-200 flex items-center justify-between">
                <span className="truncate">Regarding: <strong className="text-white">{business.name}</strong></span>
                <span className="text-purple-400 font-mono text-[10px] shrink-0 ml-2">Pre-filling message</span>
              </div>
            )}
          </div>

          {/* Developer Cards Grid */}
          <div className="grid grid-cols-1 gap-4">
            {/* DEVELOPER 1: VIKRAM */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleChooseDeveloper('vikram')}
              className="relative group flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-purple-950/40 via-[#161622] to-purple-950/20 border border-purple-500/30 hover:border-purple-400/60 shadow-lg hover:shadow-[0_0_25px_rgba(139,92,246,0.25)] transition-all text-left"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md border border-purple-400/30 shrink-0">
                  👨‍💻
                </div>
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors">
                    {DEVELOPERS.vikram.name}
                  </h3>
                  <p className="text-xs text-[#9696A6]">{DEVELOPERS.vikram.role}</p>
                  <p className="text-xs font-mono text-purple-300 font-semibold mt-1">
                    {DEVELOPERS.vikram.whatsapp}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold group-hover:bg-emerald-500 group-hover:text-black transition-all shrink-0">
                <MessageSquare className="w-4 h-4" />
                <span>Message Vikram</span>
              </div>
            </motion.button>

            {/* DEVELOPER 2: ROUNAK */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleChooseDeveloper('rounak')}
              className="relative group flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-purple-950/40 via-[#161622] to-purple-950/20 border border-purple-500/30 hover:border-purple-400/60 shadow-lg hover:shadow-[0_0_25px_rgba(139,92,246,0.25)] transition-all text-left"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-purple-800 flex items-center justify-center text-white font-bold text-lg shadow-md border border-purple-400/30 shrink-0">
                  👨‍💻
                </div>
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors">
                    {DEVELOPERS.rounak.name}
                  </h3>
                  <p className="text-xs text-[#9696A6]">{DEVELOPERS.rounak.role}</p>
                  <p className="text-xs font-mono text-purple-300 font-semibold mt-1">
                    {DEVELOPERS.rounak.whatsapp}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold group-hover:bg-emerald-500 group-hover:text-black transition-all shrink-0">
                <MessageSquare className="w-4 h-4" />
                <span>Message Rounak</span>
              </div>
            </motion.button>
          </div>

          <p className="text-[11px] text-center text-[#9696A6] mt-5">
            Pressing message will pre-fill WhatsApp with business details. You manually review & send.
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
