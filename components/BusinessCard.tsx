'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Star,
  MapPin,
  Phone,
  Globe,
  Heart,
  MessageSquare,
  Mail,
  ExternalLink,
  Flame,
  Copy,
  Check,
  Eye,
  AlertCircle,
} from 'lucide-react';
import { Business } from '@/lib/types';
import { saveLead, getSavedLeads } from '@/lib/storage';
import { canOpenWhatsApp } from '@/lib/phone-utils';

interface BusinessCardProps {
  business: Business;
  onOpenWhatsApp: (business: Business) => void;
  onOpenEmail: (business: Business) => void;
  onOpenDetails: (business: Business) => void;
  onShowToast: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

export const BusinessCard: React.FC<BusinessCardProps> = ({
  business,
  onOpenWhatsApp,
  onOpenEmail,
  onOpenDetails,
  onShowToast,
}) => {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [isSaved, setIsSaved] = useState(() => {
    return getSavedLeads().some((l) => l.id === business.id);
  });

  const hasValidPhone = canOpenWhatsApp(business.phone, business.phoneStatus);

  const handleSaveLead = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSaved) {
      onShowToast('Already saved', `${business.name} is in your leads list.`, 'info');
      return;
    }

    const res = saveLead(business);
    if (res.success) {
      setIsSaved(true);
      onShowToast('Lead saved successfully', `${business.name} added to your potential clients.`, 'success');
    } else if (res.isDuplicate) {
      setIsSaved(true);
      onShowToast('Already saved', `${business.name} is already in leads.`, 'info');
    }
  };

  const handleCopyPhone = async (e: React.MouseEvent) => {
    e.stopPropagation();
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

  const handleOpenMaps = (e: React.MouseEvent) => {
    e.stopPropagation();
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
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="relative flex flex-col justify-between rounded-2xl bg-[#111119]/80 border border-purple-500/15 hover:border-purple-500/40 p-4 sm:p-5 shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(139,92,246,0.2)] transition-all overflow-hidden group backdrop-blur-md"
    >
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl pointer-events-none group-hover:bg-purple-600/20 transition-all" />

      {/* Top Banner & Image */}
      <div>
        <div className="relative h-40 w-full rounded-xl overflow-hidden mb-4 bg-purple-950/20 border border-white/5">
          <img
            src={business.image}
            alt={business.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#111119] via-transparent to-black/40" />

          {/* Potential Client Badge */}
          {business.isPotentialClient && (
            <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-black font-extrabold text-[11px] uppercase tracking-wider shadow-[0_0_15px_rgba(245,158,11,0.5)]">
              <Flame className="w-3.5 h-3.5 fill-black" />
              <span>POTENTIAL CLIENT</span>
            </div>
          )}

          {/* Favorite Save Lead Heart */}
          <button
            onClick={handleSaveLead}
            className={`absolute top-3 right-3 p-2 rounded-full border backdrop-blur-md transition-all ${
              isSaved
                ? 'bg-rose-500/20 border-rose-500 text-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.5)]'
                : 'bg-black/50 border-white/20 text-gray-300 hover:text-white hover:bg-black/80'
            }`}
            title={isSaved ? 'Saved in Leads' : 'Save as Lead'}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500' : ''}`} />
          </button>

          {/* Category Pill */}
          <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-lg bg-black/60 border border-white/10 backdrop-blur-md text-[#A78BFA] text-xs font-medium">
            {business.category}
          </div>
        </div>

        {/* Business Title & Ratings */}
        <div className="space-y-1.5 mb-3">
          <div className="flex items-start justify-between gap-2">
            <h3
              onClick={() => onOpenDetails(business)}
              className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors cursor-pointer line-clamp-1"
            >
              {business.name}
            </h3>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 font-semibold border border-amber-500/20">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{business.rating}</span>
            </div>
            <span className="text-[#9696A6]">({business.reviews} reviews)</span>
          </div>
        </div>

        {/* Address */}
        <div className="flex items-start gap-2 text-xs text-[#9696A6] mb-3 leading-relaxed">
          <MapPin className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
          <span className="line-clamp-2">{business.address}</span>
        </div>

        {/* Status Indicators */}
        <div className="space-y-2 mb-4 pt-2 border-t border-white/5">
          {/* Website Status Badge */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#9696A6]">Website Status:</span>
            {business.websiteStatus === 'NOT_DETECTED' ? (
              <span className="px-2.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 font-semibold text-[11px] flex items-center gap-1">
                <Globe className="w-3 h-3 text-rose-400" />
                Website not detected in available listing data.
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold text-[11px] flex items-center gap-1">
                <Globe className="w-3 h-3 text-emerald-400" />
                Website Listed
              </span>
            )}
          </div>

          {/* Phone Display Status */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#9696A6]">Phone Status:</span>
            {business.phoneStatus === 'VALID' ? (
              <span className="text-emerald-400 font-semibold font-mono text-[11px] flex items-center gap-1">
                <Phone className="w-3 h-3" />
                {business.phone}
              </span>
            ) : business.phoneStatus === 'MISSING' ? (
              <span className="text-gray-500 text-[11px] italic flex items-center gap-1">
                <Phone className="w-3 h-3" />
                Phone unavailable
              </span>
            ) : (
              <span className="text-amber-400 text-[11px] flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                Phone needs verification
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Action Buttons Grid */}
      <div className="space-y-2 pt-2">
        <div className="grid grid-cols-2 gap-2">
          {/* View Details */}
          <button
            onClick={() => onOpenDetails(business)}
            className="py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
          >
            <Eye className="w-3.5 h-3.5 text-purple-400" />
            <span>Details</span>
          </button>

          {/* Google Maps */}
          <button
            onClick={handleOpenMaps}
            className="py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
          >
            <MapPin className="w-3.5 h-3.5 text-rose-400" />
            <span>Maps</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {/* WhatsApp Button */}
          <button
            disabled={!hasValidPhone}
            onClick={() => hasValidPhone && onOpenWhatsApp(business)}
            className={`py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md ${
              hasValidPhone
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)] active:scale-95'
                : 'bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed'
            }`}
            title={hasValidPhone ? 'Choose developer on WhatsApp' : 'WhatsApp unavailable (missing or invalid phone)'}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{hasValidPhone ? 'WhatsApp' : 'WhatsApp N/A'}</span>
          </button>

          {/* Email / Copy Phone Button */}
          {hasValidPhone ? (
            <button
              onClick={handleCopyPhone}
              className="py-2.5 px-3 rounded-xl bg-purple-900/40 hover:bg-purple-800/50 border border-purple-500/30 text-purple-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95"
            >
              {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedPhone ? 'Copied' : 'Copy Phone'}</span>
            </button>
          ) : (
            <button
              onClick={() => onOpenEmail(business)}
              className="py-2.5 px-3 rounded-xl bg-purple-900/40 hover:bg-purple-800/50 border border-purple-500/30 text-purple-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
