'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Home, Search, Heart, History, Settings } from 'lucide-react';

interface BottomNavProps {
  activeTab: 'dashboard' | 'search' | 'leads' | 'history' | 'settings';
  setActiveTab: (tab: 'dashboard' | 'search' | 'leads' | 'history' | 'settings') => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'leads', label: 'Leads', icon: Heart },
    { id: 'history', label: 'History', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#050507]/90 backdrop-blur-2xl border-t border-purple-500/15 px-2 py-1.5 safe-area-pb">
      <div className="grid grid-cols-5 gap-1 max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all active:scale-95"
            >
              {isActive && (
                <motion.div
                  layoutId="bottomNavGlow"
                  className="absolute inset-0 bg-purple-600/20 rounded-xl border border-purple-500/40 shadow-[0_0_15px_rgba(139,92,246,0.3)]"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}

              <Icon
                className={`w-5 h-5 relative z-10 transition-colors ${
                  isActive ? 'text-[#A78BFA] scale-110' : 'text-[#9696A6]'
                }`}
              />
              <span
                className={`text-[10px] font-bold mt-1 relative z-10 transition-colors ${
                  isActive ? 'text-white' : 'text-[#9696A6]'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
