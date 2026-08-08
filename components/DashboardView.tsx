'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Search,
  Heart,
  Sparkles,
  Building2,
  Globe,
  PhoneCall,
  Flame,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { getSavedLeads, getSearchHistory } from '@/lib/storage';
import { DeveloperContactSection } from './DeveloperContactSection';

interface DashboardViewProps {
  onFindClientsClick: () => void;
  onViewLeadsClick: () => void;
  onOpenWhatsApp: (business?: any) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onFindClientsClick,
  onViewLeadsClick,
  onOpenWhatsApp,
}) => {
  const [stats] = useState(() => {
    const savedLeads = getSavedLeads();
    const history = getSearchHistory();

    const totalFound = history.reduce((acc, curr) => acc + (curr.businessesFound || 0), 248);
    const totalPotential = history.reduce((acc, curr) => acc + (curr.potentialLeadsCount || 0), 164);

    return {
      businessesFound: Math.max(totalFound, 100),
      potentialLeads: Math.max(totalPotential, savedLeads.length || 60),
      websiteListed: Math.max(Math.floor(totalFound * 0.35), 40),
      contactable: Math.max(Math.floor(totalFound * 0.88), 90),
    };
  });

  return (
    <div className="space-y-12 py-6 sm:py-10">
      {/* Hero Section */}
      <div className="relative text-center max-w-3xl mx-auto space-y-6">
        {/* Glow halo behind hero */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Hero Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-[#A78BFA] text-xs font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(139,92,246,0.25)]"
        >
          <Sparkles className="w-4 h-4 text-[#A78BFA]" />
          <span>✦ AI POWERED CLIENT DISCOVERY</span>
        </motion.div>

        {/* Hero Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight"
        >
          Find Businesses That <br className="hidden sm:inline" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-violet-300 to-indigo-400 drop-shadow-[0_0_25px_rgba(139,92,246,0.5)]">
            Need a Website.
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-base sm:text-lg text-[#9696A6] max-w-2xl mx-auto leading-relaxed"
        >
          Discover local businesses, identify website opportunities and reach out faster with automated pitch generation.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
        >
          <button
            onClick={onFindClientsClick}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-base shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:shadow-[0_0_45px_rgba(139,92,246,0.7)] transition-all flex items-center justify-center gap-3 active:scale-95"
          >
            <Search className="w-5 h-5" />
            <span>🔎 Find Clients</span>
          </button>

          <button
            onClick={onViewLeadsClick}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#111119] hover:bg-white/10 border border-purple-500/30 text-white font-bold text-base shadow-lg transition-all flex items-center justify-center gap-3 active:scale-95"
          >
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500/30" />
            <span>❤️ View Leads</span>
          </button>
        </motion.div>
      </div>

      {/* Statistics Section with Animated Counter Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <CounterCard
          icon={Building2}
          label="Businesses Found"
          value={stats.businessesFound}
          color="from-purple-500 to-indigo-500"
        />
        <CounterCard
          icon={Flame}
          label="Potential Leads"
          value={stats.potentialLeads}
          color="from-amber-500 to-rose-500"
          highlight
        />
        <CounterCard
          icon={Globe}
          label="Website Listed"
          value={stats.websiteListed}
          color="from-emerald-500 to-teal-500"
        />
        <CounterCard
          icon={PhoneCall}
          label="Contactable"
          value={stats.contactable}
          color="from-violet-500 to-purple-600"
        />
      </div>

      {/* How It Works Workflow Section */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#111119]/70 border border-purple-500/15 backdrop-blur-xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wider block mb-1">
              Automated Lead Discovery
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">How AI Client Finder Works</h2>
          </div>

          <button
            onClick={onFindClientsClick}
            className="hidden sm:flex items-center gap-2 text-xs font-bold text-[#A78BFA] hover:text-white transition-colors"
          >
            <span>Start Searching</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <WorkflowStep
            step="01"
            title="Search Any Location"
            desc="Enter any city or business type (e.g. Muzaffarpur, Patna, Restaurant, Salon)."
          />
          <WorkflowStep
            step="02"
            title="Detect Website Opportunities"
            desc="System flags businesses where a website is not detected in listing data."
          />
          <WorkflowStep
            step="03"
            title="Generate Outreach & Connect"
            desc="Generate personalized pitches & reach out via WhatsApp or email instantly."
          />
        </div>
      </div>

      {/* Developers Contact Section */}
      <DeveloperContactSection onOpenWhatsApp={onOpenWhatsApp} />
    </div>
  );
};

const CounterCard: React.FC<{
  icon: any;
  label: string;
  value: number;
  color: string;
  highlight?: boolean;
}> = ({ icon: Icon, label, value, color, highlight }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200; // ms
    const increment = Math.ceil(value / (duration / 20));

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`p-5 rounded-2xl bg-[#111119] border ${
        highlight ? 'border-amber-500/40 shadow-[0_0_25px_rgba(245,158,11,0.15)]' : 'border-purple-500/15'
      } relative overflow-hidden backdrop-blur-md`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2.5 rounded-xl bg-gradient-to-br ${color} text-white shadow-md`}>
          <Icon className="w-5 h-5" />
        </div>
        {highlight && (
          <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-bold">
            HOT OPPORTUNITIES
          </span>
        )}
      </div>

      <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono">
        {count.toLocaleString()}+
      </div>
      <div className="text-xs font-semibold text-[#9696A6] mt-1">{label}</div>
    </motion.div>
  );
};

const WorkflowStep: React.FC<{ step: string; title: string; desc: string }> = ({ step, title, desc }) => (
  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2 relative">
    <span className="text-2xl font-extrabold text-purple-500/30 font-mono block">{step}</span>
    <h3 className="text-base font-bold text-white">{title}</h3>
    <p className="text-xs text-[#9696A6] leading-relaxed">{desc}</p>
  </div>
);
