'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Star,
  MapPin,
  Phone,
  Globe,
  Heart,
  MessageSquare,
  Mail,
  Flame,
  FileText,
  Sparkles,
  Save,
  Copy,
  Check,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { Business } from '@/lib/types';
import { saveLead, getSavedLeads, updateLeadNotes, deleteLead } from '@/lib/storage';
import { canOpenWhatsApp } from '@/lib/phone-utils';

interface BusinessDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  business: Business | null;
  onOpenWhatsApp: (business: Business) => void;
  onOpenEmail: (business: Business) => void;
  onOpenAiOutreach: (business: Business) => void;
  onShowToast: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

export const BusinessDetailsModal: React.FC<BusinessDetailsModalProps> = ({
  isOpen,
  onClose,
  business,
  onOpenWhatsApp,
  onOpenEmail,
  onOpenAiOutreach,
  onShowToast,
}) => {
  const [noteText, setNoteText] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [savedNotes, setSavedNotes] = useState('');
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [prevBizId, setPrevBizId] = useState<string | null>(null);

  if (isOpen && business && business.id !== prevBizId) {
    setPrevBizId(business.id);
    const savedList = getSavedLeads();
    const existing = savedList.find((l) => l.id === business.id);
    if (existing) {
      setIsSaved(true);
      setSavedNotes(existing.notes || '');
      setNoteText(existing.notes || '');
    } else {
      setIsSaved(false);
      setSavedNotes('');
      setNoteText('');
    }
  }

  if (!isOpen || !business) return null;

  const hasValidPhone = canOpenWhatsApp(business.phone, business.phoneStatus);

  const handleToggleSave = () => {
    if (isSaved) {
      deleteLead(business.id);
      setIsSaved(false);
      onShowToast('Lead removed', `${business.name} removed from saved leads.`, 'info');
    } else {
      saveLead(business, noteText);
      setIsSaved(true);
      onShowToast('Lead saved successfully', `${business.name} added to your leads.`, 'success');
    }
  };

  const handleSaveNotes = () => {
    if (isSaved) {
      updateLeadNotes(business.id, noteText);
      setSavedNotes(noteText);
      onShowToast('Notes updated', 'Your custom notes have been saved.', 'success');
    } else {
      saveLead(business, noteText);
      setIsSaved(true);
      setSavedNotes(noteText);
      onShowToast('Lead saved with notes', 'Business and notes saved to leads.', 'success');
    }
  };

  const handleCopyPhone = async () => {
    if (!business.phone) return;
    try {
      await navigator.clipboard.writeText(business.phone);
      setCopiedPhone(true);
      onShowToast('Phone number copied', business.phone, 'success');
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      onShowToast('Copy failed', 'Unable to copy phone number', 'error');
    }
  };

  const handleOpenMaps = () => {
    let mapsUrl = '';
    if (business.latitude && business.longitude) {
      mapsUrl = `https://www.google.com/maps/search/?api=1&query=${business.latitude},${business.longitude}`;
    } else {
      mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${business.name} ${business.address}`
      )}`;
    }
    window.open(mapsUrl, '_blank', 'noopener,noreferrer');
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
          className="relative w-full max-w-2xl bg-[#111119] border border-purple-500/20 rounded-t-3xl sm:rounded-3xl shadow-[0_0_50px_rgba(139,92,246,0.3)] z-10 overflow-hidden max-h-[92vh] flex flex-col"
        >
          {/* Top Banner Image */}
          <div className="relative h-48 sm:h-56 w-full shrink-0 overflow-hidden">
            <img src={business.image} alt={business.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111119] via-[#111119]/40 to-black/60" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/60 border border-white/20 text-gray-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {business.isPotentialClient && (
              <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-black font-extrabold text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(245,158,11,0.5)]">
                <Flame className="w-4 h-4 fill-black" />
                <span>POTENTIAL CLIENT</span>
              </div>
            )}

            <div className="absolute bottom-4 left-6 right-6">
              <span className="px-2.5 py-0.5 rounded-lg bg-purple-500/20 border border-purple-500/30 text-[#A78BFA] text-xs font-semibold">
                {business.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 leading-tight">
                {business.name}
              </h2>
            </div>
          </div>

          {/* Modal Content */}
          <div className="p-6 overflow-y-auto space-y-6 text-sm flex-1">
            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                <span className="text-xs text-[#9696A6] block">Rating</span>
                <div className="flex items-center justify-center gap-1 text-amber-400 font-bold mt-0.5">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>{business.rating}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                <span className="text-xs text-[#9696A6] block">Reviews</span>
                <span className="text-white font-bold block mt-0.5">{business.reviews}</span>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center col-span-2">
                <span className="text-xs text-[#9696A6] block">Website Status</span>
                <span className={`font-semibold text-xs mt-0.5 block ${business.websiteStatus === 'NOT_DETECTED' ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {business.websiteStatus === 'NOT_DETECTED'
                    ? 'Website not detected in available listing data.'
                    : 'Website Listed'}
                </span>
              </div>
            </div>

            {/* Address & Phone */}
            <div className="space-y-3 p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-[#9696A6] block font-medium">Location Address</span>
                  <p className="text-white font-medium">{business.address}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <span className="text-xs text-[#9696A6] block font-medium">Provider Phone</span>
                    <p className="text-white font-mono font-semibold">
                      {business.phone || 'Phone unavailable'}
                    </p>
                  </div>
                </div>

                {hasValidPhone && (
                  <button
                    onClick={handleCopyPhone}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-purple-300 text-xs font-semibold flex items-center gap-1.5 transition-all"
                  >
                    {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Notes Section */}
            <div className="space-y-2 p-4 rounded-2xl bg-purple-950/20 border border-purple-500/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-purple-300 font-bold text-xs uppercase tracking-wider">
                  <FileText className="w-4 h-4 text-purple-400" />
                  <span>Lead Notes & History</span>
                </div>
                <button
                  onClick={handleSaveNotes}
                  className="px-3 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs flex items-center gap-1 shadow-md transition-all"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Notes</span>
                </button>
              </div>

              <textarea
                rows={3}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add notes (e.g. Owner interested. Send demo tomorrow. Called Monday.)"
                className="w-full px-3 py-2.5 rounded-xl bg-black/40 border border-purple-500/30 text-white text-xs focus:outline-none focus:border-purple-400"
              />

              {/* Quick Note Tag Presets */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Owner interested', 'Send demo tomorrow', 'Called Monday', 'Follow up next week'].map(
                  (preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setNoteText((prev) => (prev ? `${prev}. ${preset}` : preset))}
                      className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-gray-300"
                    >
                      + {preset}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Bottom Actions Bar */}
          <div className="p-4 sm:p-6 border-t border-white/10 bg-[#0d0d14] flex flex-col sm:flex-row gap-2.5 shrink-0">
            <button
              onClick={handleToggleSave}
              className={`py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border transition-all ${
                isSaved
                  ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                  : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500' : ''}`} />
              <span>{isSaved ? 'Remove Lead' : 'Save Lead'}</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenAiOutreach(business);
              }}
              className="py-3 px-4 rounded-xl bg-purple-900/40 border border-purple-500/30 text-purple-200 hover:bg-purple-800/50 text-xs font-bold flex items-center justify-center gap-2 transition-all"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>AI Outreach</span>
            </button>

            <button
              onClick={handleOpenMaps}
              className="py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 text-xs font-bold flex items-center justify-center gap-2 transition-all"
            >
              <MapPin className="w-4 h-4 text-rose-400" />
              <span>Google Maps</span>
            </button>

            <button
              disabled={!hasValidPhone}
              onClick={() => {
                if (hasValidPhone) {
                  onClose();
                  onOpenWhatsApp(business);
                }
              }}
              className={`py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 flex-1 shadow-lg transition-all ${
                hasValidPhone
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                  : 'bg-gray-800 text-gray-500 cursor-not-allowed'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>{hasValidPhone ? 'WhatsApp' : 'WhatsApp N/A'}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
