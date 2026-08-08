import { NextRequest, NextResponse } from 'next/server';
import { SAMPLE_BUSINESSES } from '@/lib/constants';
import { processPhoneNumber } from '@/lib/phone-utils';
import { Business, WebsiteStatus } from '@/lib/types';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const location = searchParams.get('location') || '';
  const businessType = searchParams.get('businessType') || searchParams.get('query') || '';
  const ratingFilter = searchParams.get('rating') || 'ANY';
  const websiteStatusFilter = (searchParams.get('websiteStatus') || 'ALL') as WebsiteStatus;
  const limit = parseInt(searchParams.get('limit') || '20', 10);

  const apiKey = process.env.BUSINESS_SEARCH_API_KEY;

  // If real API key is configured, attempt external lookup
  if (apiKey && apiKey !== 'YOUR_BUSINESS_SEARCH_API_KEY') {
    try {
      const query = `${businessType} in ${location}`.trim();
      const placesUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(
        query
      )}&key=${apiKey}`;

      const res = await fetch(placesUrl);
      const data = await res.json();

      if (data.status === 'OK' && Array.isArray(data.results) && data.results.length > 0) {
        const results: Business[] = data.results.slice(0, limit).map((place: any, index: number) => {
          const rawPhone = place.formatted_phone_number || place.international_phone_number || null;
          const phoneData = processPhoneNumber(rawPhone);

          const hasWebsite = !!place.website;
          const websiteStatus = hasWebsite ? 'LISTED' : 'NOT_DETECTED';

          return {
            id: place.place_id || `place_${index}_${Date.now()}`,
            name: place.name || 'Local Business',
            category: businessType || (place.types && place.types[0]) || 'Local Business',
            rating: place.rating || 4.0,
            reviews: place.user_ratings_total || 10,
            address: place.formatted_address || `${location}`,
            phone: phoneData.normalizedPhone,
            phoneStatus: phoneData.phoneStatus,
            website: place.website || null,
            websiteStatus,
            isPotentialClient: !hasWebsite,
            latitude: place.geometry?.location?.lat || null,
            longitude: place.geometry?.location?.lng || null,
            image:
              place.photos && place.photos.length > 0
                ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=600&photo_reference=${place.photos[0].photo_reference}&key=${apiKey}`
                : SAMPLE_BUSINESSES[index % SAMPLE_BUSINESSES.length].image,
          };
        });

        // Apply filters
        const filtered = filterBusinesses(results, ratingFilter, websiteStatusFilter);

        return NextResponse.json({
          isDemoMode: false,
          total: filtered.length,
          businesses: filtered,
        });
      }
    } catch (err) {
      console.error('External API search failed, falling back to Demo Mode:', err);
    }
  }

  // Demo Mode Fallback (or if no API key is set)
  const demoResults = generateDemoResults(location, businessType, limit);
  const filteredDemo = filterBusinesses(demoResults, ratingFilter, websiteStatusFilter);

  return NextResponse.json({
    isDemoMode: true,
    message: 'Demo data — connect a business data provider to search real businesses.',
    total: filteredDemo.length,
    businesses: filteredDemo,
  });
}

function filterBusinesses(
  businesses: Business[],
  ratingFilter: string,
  websiteStatusFilter: WebsiteStatus
): Business[] {
  return businesses.filter((b) => {
    // Rating filter
    if (ratingFilter === '3+' && b.rating < 3.0) return false;
    if (ratingFilter === '4+' && b.rating < 4.0) return false;
    if (ratingFilter === '4.5+' && b.rating < 4.5) return false;

    // Website status filter
    if (websiteStatusFilter === 'LISTED' && b.websiteStatus !== 'LISTED') return false;
    if (websiteStatusFilter === 'NOT_DETECTED' && b.websiteStatus !== 'NOT_DETECTED') return false;

    return true;
  });
}

function generateDemoResults(location: string, businessType: string, limit: number): Business[] {
  const locLabel = location.trim() || 'Muzaffarpur, Bihar';
  const typeLabel = businessType.trim() || 'Restaurant';

  // Base list merged with dynamic variations based on search input
  const baseList = [...SAMPLE_BUSINESSES];

  // Dynamically tailor sample business addresses and names if specific search inputs were provided
  const tailored = baseList.map((item, idx) => {
    const isNoWeb = idx % 3 !== 2; // ~70% will have no website detected for high lead potential
    const phoneData = processPhoneNumber(item.phone);

    return {
      ...item,
      id: `demo_${idx}_${locLabel.replace(/[^a-zA-Z]/g, '')}_${typeLabel.replace(/[^a-zA-Z]/g, '')}`,
      name: item.name.includes(typeLabel) ? item.name : `${item.name.split(' ')[0]} ${typeLabel.charAt(0).toUpperCase() + typeLabel.slice(1)}`,
      category: typeLabel.charAt(0).toUpperCase() + typeLabel.slice(1),
      address: item.address.includes(locLabel) ? item.address : `${item.address.split(',')[0]}, ${locLabel}`,
      phone: phoneData.normalizedPhone,
      phoneStatus: phoneData.phoneStatus,
      websiteStatus: isNoWeb ? ('NOT_DETECTED' as const) : ('LISTED' as const),
      website: isNoWeb ? null : `https://${item.name.toLowerCase().replace(/[^a-z0-9]/g, '')}.demo.com`,
      isPotentialClient: isNoWeb,
    };
  });

  return tailored.slice(0, limit);
}
