'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  MapPin,
  Building2,
  Star,
  Globe,
  SlidersHorizontal,
  RefreshCw,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Flame,
} from 'lucide-react';
import { LOCATION_PRESETS, CATEGORY_PRESETS } from '@/lib/constants';
import { Business, WebsiteStatus } from '@/lib/types';
import { addSearchHistory } from '@/lib/storage';
import { BusinessCard } from './BusinessCard';

interface SearchSectionProps {
  onOpenWhatsApp: (business: Business) => void;
  onOpenEmail: (business: Business) => void;
  onOpenDetails: (business: Business) => void;
  onShowToast: (title: string, description?: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
  initialLocation?: string;
  initialType?: string;
}

export const SearchSection: React.FC<SearchSectionProps> = ({
  onOpenWhatsApp,
  onOpenEmail,
  onOpenDetails,
  onShowToast,
  initialLocation = 'Muzaffarpur, Bihar',
  initialType = 'Restaurant',
}) => {
  const [location, setLocation] = useState(initialLocation);
  const [businessType, setBusinessType] = useState(initialType);
  const [rating, setRating] = useState('ANY');
  const [websiteStatus, setWebsiteStatus] = useState<WebsiteStatus>('ALL');
  const [limit, setLimit] = useState(20);
  const [sortBy, setSortBy] = useState<'POTENTIAL_FIRST' | 'RATING' | 'REVIEWS'>('POTENTIAL_FIRST');

  const [loading, setLoading] = useState(false);
  const [progressStep, setProgressStep] = useState<string | null>(null);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [hasSearched, setHasSearched] = useState(false);

  const searchSteps = [
    'Preparing search...',
    'Discovering businesses...',
    'Analyzing business listings...',
    'Checking website information...',
    'Finding potential opportunities...',
    'Search Complete',
  ];

  const handleRunSearch = async () => {
    setLoading(true);
    setHasSearched(true);

    // Step-by-step progress animation cycle
    for (let i = 0; i < searchSteps.length - 1; i++) {
      setProgressStep(searchSteps[i]);
      await new Promise((resolve) => setTimeout(resolve, 350));
    }

    try {
      const queryParams = new URLSearchParams({
        location,
        businessType,
        rating,
        websiteStatus,
        limit: limit.toString(),
      });

      const res = await fetch(`/api/search?${queryParams.toString()}`);
      const data = await res.json();

      setProgressStep('Search Complete');
      await new Promise((resolve) => setTimeout(resolve, 200));

      setBusinesses(data.businesses || []);
      setIsDemoMode(!!data.isDemoMode);

      const potentialCount = (data.businesses || []).filter((b: Business) => b.isPotentialClient).length;

      // Log to Search History
      addSearchHistory({
        location: location || 'Any',
        businessType: businessType || 'All',
        rating,
        websiteStatus,
        businessesFound: (data.businesses || []).length,
        potentialLeadsCount: potentialCount,
      });

      onShowToast('Search completed', `Found ${(data.businesses || []).length} businesses (${potentialCount} website opportunities).`, 'success');
    } catch {
      onShowToast('Search error', 'Unable to fetch business listings.', 'error');
    } finally {
      setLoading(false);
      setProgressStep(null);
    }
  };

  // Run initial search once on mount
  useEffect(() => {
    let isMounted = true;
    const executeInitial = async () => {
      if (isMounted) {
        await handleRunSearch();
      }
    };
    executeInitial();
    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sort businesses
  const sortedBusinesses = [...businesses].sort((a, b) => {
    if (sortBy === 'POTENTIAL_FIRST') {
      if (a.isPotentialClient && !b.isPotentialClient) return -1;
      if (!a.isPotentialClient && b.isPotentialClient) return 1;
      return b.rating - a.rating;
    }
    if (sortBy === 'RATING') return b.rating - a.rating;
    if (sortBy === 'REVIEWS') return b.reviews - a.reviews;
    return 0;
  });

  const potentialCount = businesses.filter((b) => b.isPotentialClient).length;

  return (
    <div className="space-y-8 py-4">
      {/* Search Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#111119] border border-purple-500/20 shadow-[0_0_50px_rgba(139,92,246,0.15)] space-y-6 backdrop-blur-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-[#A78BFA] text-xs font-bold mb-1">
              <Sparkles className="w-3.5 h-3.5 text-[#A78BFA]" />
              BUSINESS OPPORTUNITY ENGINE
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Find Potential Clients</h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#9696A6]">Show:</span>
            <select
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value))}
              className="bg-black/40 border border-white/10 text-white text-xs rounded-xl px-3 py-1.5 focus:outline-none"
            >
              <option value={10}>10 Results</option>
              <option value={20}>20 Results</option>
              <option value={50}>50 Results</option>
            </select>
          </div>
        </div>

        {/* Inputs Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Location */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-300 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-purple-400" />
              <span>Location</span>
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter city, area or location"
              className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/10 text-white text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>

          {/* Business Type */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-300 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-purple-400" />
              <span>Business Type</span>
            </label>
            <input
              type="text"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              placeholder="Restaurant, Salon, Gym..."
              className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-white/10 text-white text-sm focus:border-purple-500 focus:outline-none"
            />
          </div>

          {/* Rating Filter */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-300 flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-amber-400" />
              <span>Minimum Rating</span>
            </label>
            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-[#09090e] border border-white/10 text-white text-sm focus:border-purple-500 focus:outline-none font-medium"
            >
              <option value="ANY">Any Rating</option>
              <option value="3+">3.0+ Stars</option>
              <option value="4+">4.0+ Stars</option>
              <option value="4.5+">4.5+ Stars</option>
            </select>
          </div>

          {/* Website Status Filter */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-300 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-rose-400" />
              <span>Website Status</span>
            </label>
            <select
              value={websiteStatus}
              onChange={(e) => setWebsiteStatus(e.target.value as WebsiteStatus)}
              className="w-full px-4 py-3 rounded-2xl bg-[#09090e] border border-white/10 text-white text-sm focus:border-purple-500 focus:outline-none font-medium"
            >
              <option value="ALL">All Businesses</option>
              <option value="NOT_DETECTED">Website Not Detected (Leads)</option>
              <option value="LISTED">Website Listed</option>
            </select>
          </div>
        </div>

        {/* Quick Location & Category Tags */}
        <div className="space-y-2 pt-2 border-t border-white/5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#9696A6]">Quick Locations:</span>
            {LOCATION_PRESETS.map((loc) => (
              <button
                key={loc}
                onClick={() => setLocation(loc)}
                className={`px-2.5 py-1 rounded-lg border text-[11px] transition-all ${
                  location === loc
                    ? 'bg-purple-600/30 border-purple-500 text-purple-200'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                {loc}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#9696A6]">Quick Categories:</span>
            {CATEGORY_PRESETS.map((cat) => (
              <button
                key={cat}
                onClick={() => setBusinessType(cat)}
                className={`px-2.5 py-1 rounded-lg border text-[11px] transition-all ${
                  businessType === cat
                    ? 'bg-purple-600/30 border-purple-500 text-purple-200'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Action Button & Animated Loader Overlay */}
        <div className="pt-2">
          <button
            disabled={loading}
            onClick={handleRunSearch}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-base shadow-[0_0_30px_rgba(139,92,246,0.4)] transition-all flex items-center justify-center gap-3 active:scale-98 disabled:opacity-80"
          >
            {loading ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin text-purple-200" />
                <span className="animate-pulse">{progressStep || 'Searching...'}</span>
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                <span>🔎 Find Clients</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Demo Mode Notice Banner */}
      {isDemoMode && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-3 text-amber-300 text-xs shadow-lg">
          <AlertCircle className="w-5 h-5 shrink-0 text-amber-400" />
          <div>
            <span className="font-extrabold uppercase tracking-wider text-amber-400 mr-2">DEMO MODE:</span>
            <span>Demo data — connect a business data provider (BUSINESS_SEARCH_API_KEY) to search real businesses.</span>
          </div>
        </div>
      )}

      {/* Results Header & Sorting Bar */}
      {hasSearched && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-bold text-white">Business Results</h3>
            <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold">
              {businesses.length} Found
            </span>
            {potentialCount > 0 && (
              <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-extrabold flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-amber-400" />
                {potentialCount} Potential Clients
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <SlidersHorizontal className="w-4 h-4 text-[#9696A6]" />
            <span className="text-[#9696A6]">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#111119] border border-white/10 text-white rounded-xl px-3 py-1.5 focus:outline-none font-medium"
            >
              <option value="POTENTIAL_FIRST">🔥 Potential Clients First</option>
              <option value="RATING">Highest Rating</option>
              <option value="REVIEWS">Most Reviews</option>
            </select>
          </div>
        </div>
      )}

      {/* Results Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div
              key={idx}
              className="h-96 rounded-2xl bg-[#111119] border border-white/5 p-4 space-y-4 animate-pulse"
            >
              <div className="h-40 rounded-xl bg-white/5 w-full" />
              <div className="h-6 rounded-lg bg-white/10 w-3/4" />
              <div className="h-4 rounded-lg bg-white/5 w-1/2" />
              <div className="h-12 rounded-xl bg-white/5 w-full mt-4" />
            </div>
          ))}
        </div>
      ) : sortedBusinesses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedBusinesses.map((biz) => (
            <BusinessCard
              key={biz.id}
              business={biz}
              onOpenWhatsApp={onOpenWhatsApp}
              onOpenEmail={onOpenEmail}
              onOpenDetails={onOpenDetails}
              onShowToast={onShowToast}
            />
          ))}
        </div>
      ) : hasSearched ? (
        <div className="text-center py-12 p-8 rounded-3xl bg-[#111119] border border-white/10 space-y-3">
          <Building2 className="w-12 h-12 text-gray-600 mx-auto" />
          <h4 className="text-lg font-bold text-white">Unable to Find Businesses</h4>
          <p className="text-xs text-[#9696A6] max-w-md mx-auto">
            Try loosening filters or searching for a broader location or category.
          </p>
        </div>
      ) : null}
    </div>
  );
};
