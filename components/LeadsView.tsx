'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Heart,
  Download,
  Search,
  Filter,
  Trash2,
  MessageSquare,
  Mail,
  MapPin,
  Globe,
  Phone,
  FileText,
  Star,
  CheckCircle2,
  Clock,
  ThumbsUp,
  AlertCircle,
  XCircle,
  Flame,
} from 'lucide-react';
import { Lead, LeadStatus } from '@/lib/types';
import {
  getSavedLeads,
  updateLeadStatus,
  updateLeadNotes,
  deleteLead,
  exportLeadsToCSV,
  LEADS_CHANGED_EVENT,
} from '@/lib/storage';
import { canOpenWhatsApp } from '@/lib/phone-utils';

interface LeadsViewProps {
  onOpenWhatsApp: (business: any) => void;
  onOpenEmail: (business: any) => void;
  onOpenDetails: (business: any) => void;
  onShowToast: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

export const LeadsView: React.FC<LeadsViewProps> = ({
  onOpenWhatsApp,
  onOpenEmail,
  onOpenDetails,
  onShowToast,
}) => {
  const [leads, setLeads] = useState<Lead[]>(() => getSavedLeads());
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<
    'ALL' | 'NO_WEBSITE' | 'HAS_WEBSITE' | 'HAS_PHONE' | 'HIGH_RATING'
  >('ALL');
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [tempNotes, setTempNotes] = useState('');

  useEffect(() => {
    const handleChanged = () => setLeads(getSavedLeads());

    if (typeof window !== 'undefined') {
      window.addEventListener(LEADS_CHANGED_EVENT, handleChanged);
      return () => window.removeEventListener(LEADS_CHANGED_EVENT, handleChanged);
    }
  }, []);

  const handleStatusChange = (leadId: string, status: LeadStatus) => {
    updateLeadStatus(leadId, status);
    onShowToast('Status updated', `Lead status updated to ${status}`, 'success');
  };

  const handleSaveNotes = (leadId: string) => {
    updateLeadNotes(leadId, tempNotes);
    setEditingNotesId(null);
    onShowToast('Notes saved', 'Updated notes for lead', 'success');
  };

  const handleDeleteLead = (lead: Lead) => {
    deleteLead(lead.id);
    onShowToast('Lead removed', `${lead.name} deleted from leads`, 'info');
  };

  const handleExportCSV = () => {
    if (leads.length === 0) {
      onShowToast('No leads to export', 'Save leads before exporting CSV.', 'warning');
      return;
    }
    exportLeadsToCSV(filteredLeads);
    onShowToast('CSV Exported', `Exported ${filteredLeads.length} leads to CSV file.`, 'success');
  };

  // Filtered Leads Calculation
  const filteredLeads = leads.filter((lead) => {
    const matchesQuery =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.address.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesQuery) return false;

    if (filterType === 'NO_WEBSITE') return lead.websiteStatus === 'NOT_DETECTED';
    if (filterType === 'HAS_WEBSITE') return lead.websiteStatus === 'LISTED';
    if (filterType === 'HAS_PHONE') return lead.phoneStatus === 'VALID';
    if (filterType === 'HIGH_RATING') return lead.rating >= 4.0;

    return true;
  });

  const statusBadges: Record<
    LeadStatus,
    { label: string; bg: string; border: string; text: string; icon: any }
  > = {
    NEW: { label: 'New', bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-300', icon: Clock },
    CONTACTED: { label: 'Contacted', bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-300', icon: Mail },
    INTERESTED: { label: 'Interested', bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-300', icon: ThumbsUp },
    FOLLOW_UP: { label: 'Follow-up', bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-300', icon: Clock },
    WON: { label: 'Won', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-300', icon: CheckCircle2 },
    NOT_INTERESTED: { label: 'Not Interested', bg: 'bg-rose-500/10', border: 'border-rose-500/30', text: 'text-rose-300', icon: XCircle },
  };

  return (
    <div className="space-y-8 py-4">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#111119] border border-purple-500/20 shadow-[0_0_50px_rgba(139,92,246,0.15)] space-y-6 backdrop-blur-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-rose-500/10 text-rose-500 border border-rose-500/20">
              <Heart className="w-6 h-6 fill-rose-500" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Saved Business Leads</h2>
              <p className="text-xs text-[#9696A6]">
                Manage prospects, track communication status, and export lead data.
              </p>
            </div>
          </div>

          <button
            onClick={handleExportCSV}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>Export Leads CSV</span>
          </button>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search leads..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Quick Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto text-xs">
            <Filter className="w-3.5 h-3.5 text-purple-400 shrink-0" />
            {[
              { id: 'ALL', label: 'All Leads' },
              { id: 'NO_WEBSITE', label: 'Website Not Detected' },
              { id: 'HAS_WEBSITE', label: 'Website Listed' },
              { id: 'HAS_PHONE', label: 'Has Phone' },
              { id: 'HIGH_RATING', label: '4.0+ Rating' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterType(f.id as any)}
                className={`px-3 py-1.5 rounded-xl border font-semibold transition-all ${
                  filterType === f.id
                    ? 'bg-purple-600/30 border-purple-500 text-purple-200 shadow-md'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Leads List */}
      {filteredLeads.length > 0 ? (
        <div className="space-y-4">
          {filteredLeads.map((lead) => {
            const hasValidPhone = canOpenWhatsApp(lead.phone, lead.phoneStatus);
            const statusConfig = statusBadges[lead.leadStatus] || statusBadges.NEW;

            return (
              <motion.div
                key={lead.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-2xl bg-[#111119] border border-purple-500/15 hover:border-purple-500/30 shadow-lg space-y-4 backdrop-blur-md"
              >
                {/* Top Info Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <img
                      src={lead.image}
                      alt={lead.name}
                      className="w-12 h-12 rounded-xl object-cover border border-white/10 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3
                          onClick={() => onOpenDetails(lead)}
                          className="text-base font-bold text-white hover:text-purple-300 transition-colors cursor-pointer"
                        >
                          {lead.name}
                        </h3>
                        {lead.isPotentialClient && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold flex items-center gap-1 border border-amber-500/30">
                            <Flame className="w-3 h-3 fill-amber-300" />
                            POTENTIAL CLIENT
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3 text-xs text-[#9696A6] mt-0.5">
                        <span>{lead.category}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-amber-400">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          {lead.rating}
                        </span>
                        <span>•</span>
                        <span className="truncate max-w-xs">{lead.address}</span>
                      </div>
                    </div>
                  </div>

                  {/* Status Dropdown */}
                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <span className="text-xs text-[#9696A6]">Status:</span>
                    <select
                      value={lead.leadStatus}
                      onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-bold focus:outline-none ${statusConfig.bg} ${statusConfig.border} ${statusConfig.text}`}
                    >
                      <option value="NEW" className="bg-[#111119] text-purple-300">🟣 New</option>
                      <option value="CONTACTED" className="bg-[#111119] text-blue-300">🔵 Contacted</option>
                      <option value="INTERESTED" className="bg-[#111119] text-amber-300">🟡 Interested</option>
                      <option value="FOLLOW_UP" className="bg-[#111119] text-orange-300">🟠 Follow-up</option>
                      <option value="WON" className="bg-[#111119] text-emerald-300">🟢 Won</option>
                      <option value="NOT_INTERESTED" className="bg-[#111119] text-rose-300">🔴 Not Interested</option>
                    </select>
                  </div>
                </div>

                {/* Notes Bar */}
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-xs">
                  {editingNotesId === lead.id ? (
                    <div className="space-y-2">
                      <textarea
                        rows={2}
                        value={tempNotes}
                        onChange={(e) => setTempNotes(e.target.value)}
                        className="w-full p-2 rounded-lg bg-black/50 border border-purple-500/30 text-white text-xs focus:outline-none"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditingNotesId(null)}
                          className="px-2.5 py-1 rounded-md bg-white/10 text-gray-300 hover:text-white"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveNotes(lead.id)}
                          className="px-2.5 py-1 rounded-md bg-purple-600 text-white font-semibold"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                        <span className="text-gray-300 italic">
                          {lead.notes || 'No notes added yet...'}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          setEditingNotesId(lead.id);
                          setTempNotes(lead.notes || '');
                        }}
                        className="text-purple-300 hover:underline text-[11px] shrink-0 font-semibold"
                      >
                        Edit Notes
                      </button>
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <div className="text-[11px] text-[#9696A6]">
                    Added: {new Date(lead.dateAdded).toLocaleDateString()}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      disabled={!hasValidPhone}
                      onClick={() => hasValidPhone && onOpenWhatsApp(lead)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                        hasValidPhone
                          ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                          : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </button>

                    <button
                      onClick={() => onOpenEmail(lead)}
                      className="px-3 py-1.5 rounded-xl bg-purple-900/40 hover:bg-purple-800/50 border border-purple-500/30 text-purple-200 text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email</span>
                    </button>

                    <button
                      onClick={() => handleDeleteLead(lead)}
                      className="p-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20"
                      title="Delete lead"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 p-8 rounded-3xl bg-[#111119] border border-white/10 space-y-3">
          <Heart className="w-12 h-12 text-gray-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Saved Leads Found</h3>
          <p className="text-xs text-[#9696A6] max-w-sm mx-auto">
            Find potential clients using the search feature and tap the heart icon to save them here.
          </p>
        </div>
      )}
    </div>
  );
};
