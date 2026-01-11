import { useState, useEffect } from 'react';
import { products } from '@/lib/data';

export function useAffiliateTracking() {
  const [clicks, setClicks] = useState<Record<string, number>>({});

  // Load click tracking from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('affiliate_clicks');
    if (saved) {
      setClicks(JSON.parse(saved));
    }
  }, []);

  // Track affiliate click
  const trackClick = (productId: string, merchant: string) => {
    const newClicks = {
      ...clicks,
      [productId]: (clicks[productId] || 0) + 1
    };
    setClicks(newClicks);
    localStorage.setItem('affiliate_clicks', JSON.stringify(newClicks));

    // Send tracking data to analytics (you can integrate with Google Analytics, etc.)
    console.log(`Affiliate click tracked: ${productId} - ${merchant}`);
  };

  return { trackClick, clicks };
}

// Enhanced affiliate link generator
export function generateAffiliateLink(productId: string): string {
  const product = products.find(p => p.id === productId);
  if (!product) return '#';

  // Add tracking parameters
  const baseUrl = product.affiliateLink;
  const trackingParams = new URLSearchParams({
    utm_source: 'auracommerce',
    utm_medium: 'affiliate',
    utm_campaign: 'product_page',
    product_id: productId,
    timestamp: Date.now().toString()
  });

  return `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}${trackingParams.toString()}`;
}