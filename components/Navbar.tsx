'use client';

import React from 'react';
import { Logo } from './Logo';
import { LayoutDashboard, Search, Heart, History, Settings, Circle } from 'lucide-react';

interface NavbarProps {
  activeTab: 'dashboard' | 'search' | 'leads' | 'history' | 'settings';
  setActiveTab: (tab: 'dashboard' | 'search' | 'leads' | 'history' | 'settings') => void;
  isDemoMode?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, isDemoMode = true }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'search', label: 'Find Clients', icon: Search },
    { id: 'leads', label: 'Leads', icon: Heart },
    { id: 'history', label: 'History', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#050507]/80 backdrop-blur-xl border-b border-purple-500/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div onClick={() => setActiveTab('dashboard')}>
          <Logo size="md" />
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 bg-[#111119]/80 p-1.5 rounded-2xl border border-white/5 shadow-inner">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  isActive
                    ? 'text-white bg-gradient-to-r from-purple-600/90 to-indigo-600/90 shadow-[0_0_15px_rgba(139,92,246,0.4)]'
                    : 'text-[#9696A6] hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#9696A6]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Status Badge */}
        <div className="flex items-center gap-3">
          {isDemoMode ? (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-extrabold tracking-wider animate-pulse shadow-[0_0_12px_rgba(245,158,11,0.2)]">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>DEMO MODE</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <Circle className="w-2 h-2 fill-emerald-400 text-emerald-400 animate-pulse" />
              <span>System Ready</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
