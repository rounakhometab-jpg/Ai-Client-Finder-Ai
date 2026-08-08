export type WebsiteStatus = 'ALL' | 'LISTED' | 'NOT_DETECTED';

export type PhoneStatus = 'VALID' | 'MISSING' | 'INVALID';

export type LeadStatus = 'NEW' | 'CONTACTED' | 'INTERESTED' | 'FOLLOW_UP' | 'WON' | 'NOT_INTERESTED';

export interface Business {
  id: string; // provider / place unique id
  name: string;
  category: string;
  rating: number;
  reviews: number;
  address: string;
  phone: string | null;
  phoneStatus: PhoneStatus;
  website: string | null;
  websiteStatus: 'LISTED' | 'NOT_DETECTED';
  isPotentialClient: boolean;
  latitude: number | null;
  longitude: number | null;
  image: string;
  email?: string | null;
}

export interface Lead extends Business {
  dateAdded: string; // ISO string
  leadStatus: LeadStatus;
  notes: string;
  updatedAt: string;
}

export interface SearchHistoryItem {
  id: string;
  location: string;
  businessType: string;
  rating: string;
  websiteStatus: WebsiteStatus;
  timestamp: string;
  businessesFound: number;
  potentialLeadsCount: number;
}

export interface SearchParams {
  location: string;
  businessType: string;
  rating: string; // 'ANY' | '3+' | '4+' | '4.5+'
  websiteStatus: WebsiteStatus;
  limit: number;
}

export interface DeveloperInfo {
  id: 'vikram' | 'rounak';
  name: string;
  role: string;
  whatsapp: string; // e.g. "+91 9205295106"
  rawPhone: string; // e.g. "919205295106"
  email: string;
  avatarBg: string;
}

export interface SettingsConfig {
  defaultDeveloper: 'vikram' | 'rounak';
  whatsappTemplate: 'professional' | 'friendly' | 'short';
  animationIntensity: 'low' | 'medium' | 'high';
  theme: 'dark' | 'system';
  defaultRating: string;
  defaultResultCount: number;
  defaultWebsiteStatus: WebsiteStatus;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  description?: string;
}
