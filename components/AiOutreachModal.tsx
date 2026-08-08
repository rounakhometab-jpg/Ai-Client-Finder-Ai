'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, MessageSquare, Mail, Copy, Check, ExternalLink, RefreshCw } from 'lucide-react';
import { DEVELOPERS } from '@/lib/constants';
import { Business } from '@/lib/types';

interface AiOutreachModalProps {
  isOpen: boolean;
  onClose: () => void;
  business?: Business | null;
  onOpenWhatsApp: (business: Business) => void;
  onShowToast: (title: string, description?: string) => void;
}

export const AiOutreachModal: React.FC<AiOutreachModalProps> = ({
  isOpen,
  onClose,
  business,
  onOpenWhatsApp,
  onShowToast,
}) => {
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [websiteStatus, setWebsiteStatus] = useState<'NOT_DETECTED' | 'LISTED'>('NOT_DETECTED');
  const [developerKey, setDeveloperKey] = useState<'vikram' | 'rounak'>('vikram');
  const [specialNotes, setSpecialNotes] = useState('');

  const [loading, setLoading] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<{
    format: 'whatsapp' | 'email';
    message?: string;
    subject?: string;
    body?: string;
    isAiGenerated?: boolean;
  } | null>(null);

  const [copied, setCopied] = useState(false);

  const [prevBusinessId, setPrevBusinessId] = useState<string | null>(null);

  if (isOpen && business && business.id !== prevBusinessId) {
    setPrevBusinessId(business.id);
    setBusinessName(business.name);
    setCategory(business.category);
    setLocation(business.address || '');
    setWebsiteStatus(business.websiteStatus);
  }

  if (!isOpen) return null;

  const handleGenerate = async (format: 'whatsapp' | 'email') => {
    setLoading(true);
    setGeneratedContent(null);

    try {
      const res = await fetch('/api/generate-outreach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName,
          category,
          location,
          websiteStatus,
          developerKey,
          specialNotes,
          format,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setGeneratedContent({
          format,
          message: data.message,
          subject: data.subject,
          body: data.body,
          isAiGenerated: data.isAiGenerated,
        });
        onShowToast('Outreach generated', format === 'whatsapp' ? 'WhatsApp pitch created' : 'Email offer created');
      } else {
        onShowToast('Generation error', 'Failed to generate message, try again');
      }
    } catch {
      onShowToast('Network error', 'Unable to reach AI generation service');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!generatedContent) return;
    const textToCopy =
      generatedContent.format === 'email'
        ? `Subject: ${generatedContent.subject}\n\n${generatedContent.body}`
        : generatedContent.message || '';

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      onShowToast('Copied to clipboard', 'Message ready for pasting');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onShowToast('Copy failed', 'Please copy text manually');
    }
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
          className="relative w-full max-w-2xl bg-[#111119] border border-purple-500/20 rounded-t-3xl sm:rounded-3xl p-6 shadow-[0_0_50px_rgba(139,92,246,0.3)] z-10 overflow-hidden max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <Sparkles className="w-5 h-5 text-[#A78BFA]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">AI Outreach Generator</h3>
                <p className="text-xs text-[#9696A6]">Craft personalized, high-converting client pitches</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Controls */}
          <div className="py-4 overflow-y-auto space-y-4 text-xs shrink-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-gray-400 font-semibold mb-1">Business Name:</label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Royal Family Restaurant"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-gray-400 font-semibold mb-1">Category:</label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g. Restaurant"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-gray-400 font-semibold mb-1">Location:</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Muzaffarpur, Bihar"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-gray-400 font-semibold mb-1">Developer Sender:</label>
                <select
                  value={developerKey}
                  onChange={(e) => setDeveloperKey(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-[#111119] border border-white/10 text-white focus:outline-none focus:border-purple-500 font-medium"
                >
                  <option value="vikram">👨‍💻 {DEVELOPERS.vikram.name}</option>
                  <option value="rounak">👨‍💻 {DEVELOPERS.rounak.name}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-gray-400 font-semibold mb-1">Special Angle / Notes:</label>
              <input
                type="text"
                value={specialNotes}
                onChange={(e) => setSpecialNotes(e.target.value)}
                placeholder="e.g. Highlight modern online ordering, mobile menu, quick setup"
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Generation Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                disabled={loading}
                onClick={() => handleGenerate('whatsapp')}
                className="py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <MessageSquare className="w-4 h-4" />}
                <span>Generate WhatsApp</span>
              </button>

              <button
                disabled={loading}
                onClick={() => handleGenerate('email')}
                className="py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
                <span>Generate Email</span>
              </button>
            </div>

            {/* AI Result Box */}
            {generatedContent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 rounded-2xl bg-purple-950/30 border border-purple-500/30 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-300 flex items-center gap-1.5 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    {generatedContent.isAiGenerated ? 'Gemini AI Generated Pitch' : 'Smart Template Pitch'}
                  </span>

                  <button
                    onClick={handleCopy}
                    className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                {generatedContent.format === 'email' ? (
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-black/40 border border-white/10">
                      <span className="text-[#9696A6] block text-[10px]">Subject:</span>
                      <p className="text-white font-bold">{generatedContent.subject}</p>
                    </div>

                    <div className="p-3 rounded-xl bg-black/40 border border-white/10 whitespace-pre-wrap text-gray-200 leading-relaxed max-h-48 overflow-y-auto">
                      {generatedContent.body}
                    </div>
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10 whitespace-pre-wrap text-gray-200 leading-relaxed max-h-56 overflow-y-auto font-sans text-xs">
                    {generatedContent.message}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
