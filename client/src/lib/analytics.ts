import { useEffect } from 'react';

// Google Analytics 4
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

export const GA_TRACKING_ID = import.meta.env.VITE_GA_TRACKING_ID || 378917841; // Replace with your GA Tracking ID
// Initialize Google Analytics
export const initGA = () => {
  if (typeof window !== 'undefined') {
    // Load Google Analytics script
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
    document.head.appendChild(script);

    // Initialize gtag
    window.dataLayer = window.dataLayer || [];
    window.gtag = function() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_TRACKING_ID, {
      page_title: document.title,
      page_location: window.location.href,
    });
  }
};

// Track page views
export const trackPageView = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_TRACKING_ID, {
      page_path: url,
    });
  }
};

// Track custom events
export const trackEvent = (action: string, parameters: Record<string, any> = {}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      ...parameters,
      timestamp: new Date().toISOString(),
    });
  }
};

// Track affiliate clicks
export const trackAffiliateClick = (productId: string, merchant: string, productName: string, price: number) => {
  trackEvent('affiliate_click', {
    product_id: productId,
    merchant: merchant,
    product_name: productName,
    value: price,
    currency: 'USD',
    event_category: 'affiliate',
    event_label: `${merchant} - ${productName}`,
  });
};

// Track product views
export const trackProductView = (productId: string, productName: string, price: number) => {
  trackEvent('view_item', {
    currency: 'USD',
    value: price,
    items: [{
      item_id: productId,
      item_name: productName,
      price: price,
      quantity: 1,
    }],
  });
};

// Track user registration
export const trackUserRegistration = (userType: 'user' | 'admin') => {
  trackEvent('sign_up', {
    method: userType,
    event_category: 'engagement',
  });
};

// Track user login
export const trackUserLogin = (userType: 'user' | 'admin') => {
  trackEvent('login', {
    method: userType,
    event_category: 'engagement',
  });
};

// React hook for analytics
export const useAnalytics = () => {
  useEffect(() => {
    initGA();
  }, []);

  return {
    trackEvent,
    trackAffiliateClick,
    trackProductView,
    trackUserRegistration,
    trackUserLogin,
    trackPageView,
  };
};