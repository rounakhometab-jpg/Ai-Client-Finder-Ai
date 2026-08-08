'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Settings, Save, Trash2, Check, User, MessageSquare, Sparkles, Sliders } from 'lucide-react';
import { SettingsConfig } from '@/lib/types';
import { getSettings, saveSettings, clearAllLeads, clearSearchHistory } from '@/lib/storage';
import { DEVELOPERS } from '@/lib/constants';

interface SettingsViewProps {
  onShowToast: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ onShowToast }) => {
  const [config, setConfig] = useState<SettingsConfig>(() => getSettings());
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    saveSettings(config);
    setSaved(true);
    onShowToast('Settings saved', 'Your preferences have been updated.', 'success');
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClearLeadsClick = () => {
    if (window.confirm('Are you sure you want to clear all saved leads? This cannot be undone.')) {
      clearAllLeads();
      onShowToast('Leads cleared', 'All saved leads removed.', 'info');
    }
  };

  const handleClearHistoryClick = () => {
    if (window.confirm('Are you sure you want to clear all search history? This cannot be undone.')) {
      clearSearchHistory();
      onShowToast('History cleared', 'Search history cleared.', 'info');
    }
  };

  return (
    <div className="space-y-8 py-4 max-w-3xl mx-auto">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#111119] border border-purple-500/20 shadow-[0_0_50px_rgba(139,92,246,0.15)] backdrop-blur-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Application Settings</h2>
            <p className="text-xs text-[#9696A6]">Configure default developers, templates & data</p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all active:scale-95"
        >
          {saved ? <Check className="w-4 h-4 text-emerald-400" /> : <Save className="w-4 h-4" />}
          <span>{saved ? 'Saved' : 'Save Preferences'}</span>
        </button>
      </div>

      {/* Developer Preference */}
      <div className="p-6 rounded-2xl bg-[#111119] border border-purple-500/15 space-y-4">
        <div className="flex items-center gap-2 font-bold text-white text-sm">
          <User className="w-4 h-4 text-purple-400" />
          <span>Default Developer Preference</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setConfig({ ...config, defaultDeveloper: 'vikram' })}
            className={`p-4 rounded-xl border flex items-center justify-between text-left transition-all ${
              config.defaultDeveloper === 'vikram'
                ? 'bg-purple-600/30 border-purple-500 text-white shadow-[0_0_20px_rgba(139,92,246,0.25)]'
                : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
            }`}
          >
            <div>
              <p className="font-bold text-sm">{DEVELOPERS.vikram.name}</p>
              <p className="text-xs text-[#9696A6]">{DEVELOPERS.vikram.whatsapp}</p>
            </div>
            {config.defaultDeveloper === 'vikram' && <Check className="w-5 h-5 text-purple-400" />}
          </button>

          <button
            type="button"
            onClick={() => setConfig({ ...config, defaultDeveloper: 'rounak' })}
            className={`p-4 rounded-xl border flex items-center justify-between text-left transition-all ${
              config.defaultDeveloper === 'rounak'
                ? 'bg-purple-600/30 border-purple-500 text-white shadow-[0_0_20px_rgba(139,92,246,0.25)]'
                : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
            }`}
          >
            <div>
              <p className="font-bold text-sm">{DEVELOPERS.rounak.name}</p>
              <p className="text-xs text-[#9696A6]">{DEVELOPERS.rounak.whatsapp}</p>
            </div>
            {config.defaultDeveloper === 'rounak' && <Check className="w-5 h-5 text-purple-400" />}
          </button>
        </div>
      </div>

      {/* WhatsApp Pitch Tone */}
      <div className="p-6 rounded-2xl bg-[#111119] border border-purple-500/15 space-y-4">
        <div className="flex items-center gap-2 font-bold text-white text-sm">
          <MessageSquare className="w-4 h-4 text-emerald-400" />
          <span>WhatsApp Pitch Tone</span>
        </div>

        <div className="grid grid-cols-3 gap-3 text-xs">
          {[
            { id: 'professional', label: 'Professional' },
            { id: 'friendly', label: 'Friendly' },
            { id: 'short', label: 'Short & Direct' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setConfig({ ...config, whatsappTemplate: t.id as any })}
              className={`py-3 px-3 rounded-xl border font-bold transition-all ${
                config.whatsappTemplate === t.id
                  ? 'bg-purple-600/30 border-purple-500 text-purple-200 shadow-md'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* UI & Animation Preferences */}
      <div className="p-6 rounded-2xl bg-[#111119] border border-purple-500/15 space-y-4">
        <div className="flex items-center gap-2 font-bold text-white text-sm">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Animation Intensity</span>
        </div>

        <div className="grid grid-cols-3 gap-3 text-xs">
          {[
            { id: 'low', label: 'Low (Subtle)' },
            { id: 'medium', label: 'Medium' },
            { id: 'high', label: 'High (Futuristic Glow)' },
          ].map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setConfig({ ...config, animationIntensity: a.id as any })}
              className={`py-3 px-3 rounded-xl border font-bold transition-all ${
                config.animationIntensity === a.id
                  ? 'bg-purple-600/30 border-purple-500 text-purple-200 shadow-md'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* Danger Zone / Data Management */}
      <div className="p-6 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-4">
        <div className="flex items-center gap-2 font-bold text-rose-400 text-sm">
          <Trash2 className="w-4 h-4 text-rose-400" />
          <span>Data Storage & Local Storage Management</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleClearLeadsClick}
            className="flex-1 py-3 px-4 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear Saved Leads</span>
          </button>

          <button
            onClick={handleClearHistoryClick}
            className="flex-1 py-3 px-4 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear Search History</span>
          </button>
        </div>
      </div>
    </div>
  );
};
