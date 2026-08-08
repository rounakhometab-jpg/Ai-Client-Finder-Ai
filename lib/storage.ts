import { Lead, SearchHistoryItem, SettingsConfig, Business, LeadStatus } from './types';
import { DEFAULT_SETTINGS } from './constants';

const LEADS_KEY = 'ai_client_finder_leads';
const HISTORY_KEY = 'ai_client_finder_search_history';
const SETTINGS_KEY = 'ai_client_finder_settings';

// Custom event names for cross-component reactive updates
export const LEADS_CHANGED_EVENT = 'ai_client_finder_leads_changed';
export const HISTORY_CHANGED_EVENT = 'ai_client_finder_history_changed';
export const SETTINGS_CHANGED_EVENT = 'ai_client_finder_settings_changed';

function dispatchCustomEvent(eventName: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(eventName));
  }
}

// LEADS API
export function getSavedLeads(): Lead[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LEADS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveLead(business: Business, initialNotes = ''): { success: boolean; isDuplicate: boolean } {
  const existingLeads = getSavedLeads();
  const isDuplicate = existingLeads.some((l) => l.id === business.id);

  if (isDuplicate) {
    return { success: false, isDuplicate: true };
  }

  const newLead: Lead = {
    ...business,
    dateAdded: new Date().toISOString(),
    leadStatus: 'NEW',
    notes: initialNotes,
    updatedAt: new Date().toISOString(),
  };

  const updated = [newLead, ...existingLeads];
  try {
    localStorage.setItem(LEADS_KEY, JSON.stringify(updated));
    dispatchCustomEvent(LEADS_CHANGED_EVENT);
    return { success: true, isDuplicate: false };
  } catch {
    return { success: false, isDuplicate: false };
  }
}

export function updateLeadStatus(leadId: string, status: LeadStatus): boolean {
  const leads = getSavedLeads();
  const idx = leads.findIndex((l) => l.id === leadId);
  if (idx === -1) return false;

  leads[idx].leadStatus = status;
  leads[idx].updatedAt = new Date().toISOString();
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  dispatchCustomEvent(LEADS_CHANGED_EVENT);
  return true;
}

export function updateLeadNotes(leadId: string, notes: string): boolean {
  const leads = getSavedLeads();
  const idx = leads.findIndex((l) => l.id === leadId);
  if (idx === -1) return false;

  leads[idx].notes = notes;
  leads[idx].updatedAt = new Date().toISOString();
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  dispatchCustomEvent(LEADS_CHANGED_EVENT);
  return true;
}

export function deleteLead(leadId: string): boolean {
  const leads = getSavedLeads();
  const filtered = leads.filter((l) => l.id !== leadId);
  localStorage.setItem(LEADS_KEY, JSON.stringify(filtered));
  dispatchCustomEvent(LEADS_CHANGED_EVENT);
  return true;
}

export function clearAllLeads(): void {
  localStorage.removeItem(LEADS_KEY);
  dispatchCustomEvent(LEADS_CHANGED_EVENT);
}

// SEARCH HISTORY API
export function getSearchHistory(): SearchHistoryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addSearchHistory(item: Omit<SearchHistoryItem, 'id' | 'timestamp'>): void {
  const history = getSearchHistory();
  const newItem: SearchHistoryItem = {
    ...item,
    id: `hist_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    timestamp: new Date().toISOString(),
  };

  const updated = [newItem, ...history].slice(0, 50); // Keep last 50
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  dispatchCustomEvent(HISTORY_CHANGED_EVENT);
}

export function deleteHistoryItem(id: string): void {
  const history = getSearchHistory();
  const filtered = history.filter((h) => h.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
  dispatchCustomEvent(HISTORY_CHANGED_EVENT);
}

export function clearSearchHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
  dispatchCustomEvent(HISTORY_CHANGED_EVENT);
}

// SETTINGS API
export function getSettings(): SettingsConfig {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: Partial<SettingsConfig>): void {
  const current = getSettings();
  const updated = { ...current, ...settings };
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
  dispatchCustomEvent(SETTINGS_CHANGED_EVENT);
}

// CSV EXPORT GENERATOR
export function exportLeadsToCSV(leads: Lead[]): void {
  if (!leads || leads.length === 0) return;

  const headers = [
    'Business ID',
    'Business Name',
    'Category',
    'Phone',
    'Address',
    'Website',
    'Rating',
    'Reviews',
    'Latitude',
    'Longitude',
    'Website Status',
    'Lead Status',
    'Notes',
    'Date Added',
  ];

  const rows = leads.map((l) => [
    `"${l.id || ''}"`,
    `"${(l.name || '').replace(/"/g, '""')}"`,
    `"${(l.category || '').replace(/"/g, '""')}"`,
    `"${l.phone || ''}"`,
    `"${(l.address || '').replace(/"/g, '""')}"`,
    `"${l.website || ''}"`,
    l.rating || 0,
    l.reviews || 0,
    l.latitude || '',
    l.longitude || '',
    `"${l.websiteStatus === 'NOT_DETECTED' ? 'Website not detected' : 'Website listed'}"`,
    `"${l.leadStatus}"`,
    `"${(l.notes || '').replace(/"/g, '""')}"`,
    `"${l.dateAdded}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `AI_Client_Finder_Leads_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
