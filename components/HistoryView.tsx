'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { History, Search, Trash2, MapPin, Building2, Flame, Clock } from 'lucide-react';
import { SearchHistoryItem } from '@/lib/types';
import {
  getSearchHistory,
  deleteHistoryItem,
  clearSearchHistory,
  HISTORY_CHANGED_EVENT,
} from '@/lib/storage';

interface HistoryViewProps {
  onSearchAgain: (location: string, businessType: string) => void;
  onShowToast: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ onSearchAgain, onShowToast }) => {
  const [history, setHistory] = useState<SearchHistoryItem[]>(() => getSearchHistory());

  useEffect(() => {
    const handleChanged = () => setHistory(getSearchHistory());

    if (typeof window !== 'undefined') {
      window.addEventListener(HISTORY_CHANGED_EVENT, handleChanged);
      return () => window.removeEventListener(HISTORY_CHANGED_EVENT, handleChanged);
    }
  }, []);

  const handleDeleteItem = (id: string) => {
    deleteHistoryItem(id);
    onShowToast('History item deleted', 'Removed from search logs', 'info');
  };

  const handleClearAll = () => {
    clearSearchHistory();
    onShowToast('History cleared', 'All search history logs deleted', 'info');
  };

  return (
    <div className="space-y-8 py-4">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#111119] border border-purple-500/20 shadow-[0_0_50px_rgba(139,92,246,0.15)] backdrop-blur-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <History className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Search History</h2>
            <p className="text-xs text-[#9696A6]">Review previous business discovery runs</p>
          </div>
        </div>

        {history.length > 0 && (
          <button
            onClick={handleClearAll}
            className="px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs font-semibold flex items-center gap-2 transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {/* History List */}
      {history.length > 0 ? (
        <div className="space-y-3">
          {history.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 sm:p-5 rounded-2xl bg-[#111119] border border-purple-500/15 hover:border-purple-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md backdrop-blur-md"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-base font-bold text-white flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-purple-400" />
                    {item.businessType}
                  </span>
                  <span className="text-xs text-[#9696A6] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-400" />
                    {item.location}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-[#9696A6]">
                  <span className="flex items-center gap-1 text-gray-400">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(item.timestamp).toLocaleString()}
                  </span>
                  <span>•</span>
                  <span className="text-purple-300 font-semibold">{item.businessesFound} Found</span>
                  <span>•</span>
                  <span className="text-amber-400 font-bold flex items-center gap-1">
                    <Flame className="w-3 h-3 fill-amber-400" />
                    {item.potentialLeadsCount} Potential Opportunities
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  onClick={() => onSearchAgain(item.location, item.businessType)}
                  className="px-4 py-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-200 text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Search Again</span>
                </button>

                <button
                  onClick={() => handleDeleteItem(item.id)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-gray-400 hover:text-rose-400 border border-white/10"
                  title="Delete item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 p-8 rounded-3xl bg-[#111119] border border-white/10 space-y-3">
          <History className="w-12 h-12 text-gray-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Search History Yet</h3>
          <p className="text-xs text-[#9696A6] max-w-sm mx-auto">
            Your search history will appear here automatically when you run business searches.
          </p>
        </div>
      )}
    </div>
  );
};
