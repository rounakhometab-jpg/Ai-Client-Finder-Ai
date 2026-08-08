'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Copy, ExternalLink, Sparkles, Check } from 'lucide-react';
import { DEVELOPERS, BUSINESS_EMAIL } from '@/lib/constants';
import { Business } from '@/lib/types';

interface EmailComposerModalProps {
  isOpen: boolean;
  onClose: () => void;
  business?: Business | null;
  onShowToast: (title: string, description?: string) => void;
}

export const EmailComposerModal: React.FC<EmailComposerModalProps> = ({
  isOpen,
  onClose,
  business,
  onShowToast,
}) => {
  const [selectedDev, setSelectedDev] = useState<'vikram' | 'rounak'>('vikram');
  const [recipient, setRecipient] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [copied, setCopied] = useState(false);

  const [prevSyncKey, setPrevSyncKey] = useState<string | null>(null);
  const currentSyncKey = `${isOpen}_${business?.id}_${selectedDev}`;

  if (isOpen && business && currentSyncKey !== prevSyncKey) {
    setPrevSyncKey(currentSyncKey);
    const dev = DEVELOPERS[selectedDev];
    setRecipient(business.email || `contact@${business.name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`);
    setSubject(`Website Opportunity for ${business.name}`);

    const msg =
      `Hello ${business.name},\n\n` +
      `I’m ${dev.name}, a freelance web developer.\n\n` +
      `I came across your business and wanted to reach out regarding a possible website for your business.\n\n` +
      `I create modern, responsive and mobile-friendly websites designed to improve online presence.\n\n` +
      `I noticed that a website was not detected in the available business listing information.\n\n` +
      `If you're interested, I’d be happy to create a quick website concept for your business.\n\n` +
      `Regards,\n\n` +
      `${dev.name}\n\n` +
      `WhatsApp:\n${dev.whatsapp}\n\n` +
      `Email:\n${BUSINESS_EMAIL}`;

    setBody(msg);
  }

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      const fullContent = `To: ${recipient}\nSubject: ${subject}\n\n${body}`;
      await navigator.clipboard.writeText(fullContent);
      setCopied(true);
      onShowToast('Email copied', 'Email content copied to clipboard.');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onShowToast('Copy failed', 'Please select text manually to copy.');
    }
  };

  const handleOpenEmailApp = () => {
    const mailtoUrl = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    onShowToast('Opening Email Client', 'Constructed mailto link safely.');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0"
        />

        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          className="relative w-full max-w-xl bg-[#111119] border border-purple-500/20 rounded-t-3xl sm:rounded-3xl p-6 shadow-[0_0_50px_rgba(139,92,246,0.3)] z-10 overflow-hidden max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Email Composer</h3>
                <p className="text-xs text-[#9696A6]">Send personalized website offer to prospect</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Content */}
          <div className="py-4 overflow-y-auto space-y-4 text-xs shrink-1">
            {/* Developer Toggle */}
            <div>
              <label className="block text-gray-400 font-semibold mb-1.5">Sending Developer:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedDev('vikram')}
                  className={`p-2.5 rounded-xl border flex items-center justify-center gap-2 font-medium transition-all ${
                    selectedDev === 'vikram'
                      ? 'bg-purple-600/30 border-purple-500 text-white shadow-[0_0_15px_rgba(139,92,246,0.3)]'
                      : 'bg-white/5 border-white/10 text-gray-400'
                  }`}
                >
                  <span>👨‍💻 {DEVELOPERS.vikram.name}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDev('rounak')}
                  className={`p-2.5 rounded-xl border flex items-center justify-center gap-2 font-medium transition-all ${
                    selectedDev === 'rounak'
                      ? 'bg-purple-600/30 border-purple-500 text-white shadow-[0_0_15px_rgba(139,92,246,0.3)]'
                      : 'bg-white/5 border-white/10 text-gray-400'
                  }`}
                >
                  <span>👨‍💻 {DEVELOPERS.rounak.name}</span>
                </button>
              </div>
            </div>

            {/* Recipient */}
            <div>
              <label className="block text-gray-400 font-semibold mb-1">To:</label>
              <input
                type="email"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:border-purple-500 focus:outline-none"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-gray-400 font-semibold mb-1">Subject:</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:border-purple-500 focus:outline-none font-medium"
              />
            </div>

            {/* Message Body */}
            <div>
              <label className="block text-gray-400 font-semibold mb-1">Message Body:</label>
              <textarea
                rows={8}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:border-purple-500 focus:outline-none leading-relaxed font-sans"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={handleCopyEmail}
              className="flex-1 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy Email'}</span>
            </button>

            <button
              onClick={handleOpenEmailApp}
              className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all active:scale-95"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Email App</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
