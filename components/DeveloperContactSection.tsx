'use client';

import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Mail, Code, Sparkles, Phone } from 'lucide-react';
import { DEVELOPERS, BUSINESS_EMAIL } from '@/lib/constants';

interface DeveloperContactSectionProps {
  onOpenWhatsApp: (business?: any) => void;
}

export const DeveloperContactSection: React.FC<DeveloperContactSectionProps> = ({
  onOpenWhatsApp,
}) => {
  const handleDirectWhatsApp = (devKey: 'vikram' | 'rounak') => {
    const dev = DEVELOPERS[devKey];
    const message =
      `Hello ${dev.name} 👋\n\n` +
      `I came across your AI Client Finder and wanted to get in touch regarding website development.\n\n` +
      `I’m interested in creating a professional, modern and mobile-friendly website for my business.\n\n` +
      `Could you please share some details about your website development services, pricing and available packages?\n\n` +
      `Thank you! 😊`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${dev.rawPhone}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  const handleSendEmail = () => {
    window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(
      'Inquiry for Website Development Services'
    )}`;
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-[#111119] border border-purple-500/20 shadow-[0_0_40px_rgba(139,92,246,0.15)] space-y-6 backdrop-blur-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-[#A78BFA] text-xs font-bold mb-1">
            <Code className="w-3.5 h-3.5 text-[#A78BFA]" />
            EXPERT FREELANCE DEVELOPERS
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">Contact Development Team</h2>
        </div>

        <button
          onClick={handleSendEmail}
          className="text-xs font-mono text-purple-300 hover:text-white flex items-center gap-1.5 transition-colors"
        >
          <Mail className="w-4 h-4 text-purple-400" />
          <span>{BUSINESS_EMAIL}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* DEVELOPER 1: VIKRAM */}
        <motion.div
          whileHover={{ y: -3 }}
          className="p-5 rounded-2xl bg-gradient-to-br from-purple-950/40 via-[#161622] to-black/60 border border-purple-500/30 flex flex-col justify-between space-y-4"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white text-xl font-bold shadow-lg">
                👨‍💻
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{DEVELOPERS.vikram.name}</h3>
                <p className="text-xs text-[#9696A6]">{DEVELOPERS.vikram.role}</p>
                <p className="text-xs font-mono text-purple-300 font-bold mt-1 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-purple-400" />
                  {DEVELOPERS.vikram.whatsapp}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => handleDirectWhatsApp('vikram')}
            className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all active:scale-95"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp Vikram</span>
          </button>
        </motion.div>

        {/* DEVELOPER 2: ROUNAK */}
        <motion.div
          whileHover={{ y: -3 }}
          className="p-5 rounded-2xl bg-gradient-to-br from-purple-950/40 via-[#161622] to-black/60 border border-purple-500/30 flex flex-col justify-between space-y-4"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-purple-800 flex items-center justify-center text-white text-xl font-bold shadow-lg">
                👨‍💻
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{DEVELOPERS.rounak.name}</h3>
                <p className="text-xs text-[#9696A6]">{DEVELOPERS.rounak.role}</p>
                <p className="text-xs font-mono text-purple-300 font-bold mt-1 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-purple-400" />
                  {DEVELOPERS.rounak.whatsapp}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => handleDirectWhatsApp('rounak')}
            className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all active:scale-95"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp Rounak</span>
          </button>
        </motion.div>
      </div>

      {/* Global Email Action Bar */}
      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-white">Business Development Email</p>
            <p className="text-xs font-mono text-purple-300">{BUSINESS_EMAIL}</p>
          </div>
        </div>

        <button
          onClick={handleSendEmail}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all active:scale-95"
        >
          Send Email
        </button>
      </div>
    </div>
  );
};
