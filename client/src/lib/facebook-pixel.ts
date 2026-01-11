// Facebook Pixel Integration
import { useEffect } from 'react';

declare global {
  interface Window {
    fbq: (...args: any[]) => void;
  }
}

export const FB_PIXEL_ID = import.meta.env.VITE_FB_PIXEL_ID || 'YOUR_PIXEL_ID'; // Replace with your Facebook Pixel ID

// Initialize Facebook Pixel
export const initFacebookPixel = () => {
  if (typeof window !== 'undefined') {
    // Load Facebook Pixel script
    const script = document.createElement('script');
    script.innerHTML = `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '${FB_PIXEL_ID}');
      fbq('track', 'PageView');
    `;
    document.head.appendChild(script);
  }
};

// Track custom events
export const trackFacebookEvent = (event: string, parameters: Record<string, any> = {}) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', event, parameters);
  }
};

// Track affiliate clicks for retargeting
export const trackFacebookAffiliateClick = (productId: string, merchant: string, productName: string, price: number) => {
  trackFacebookEvent('Lead', {
    content_name: productName,
    content_category: 'affiliate_product',
    content_ids: [productId],
    content_type: 'product',
    value: price,
    currency: 'USD',
    custom_data: {
      merchant: merchant,
    },
  });
};

// Track product views for retargeting
export const trackFacebookProductView = (productId: string, productName: string, price: number) => {
  trackFacebookEvent('ViewContent', {
    content_name: productName,
    content_category: 'product',
    content_ids: [productId],
    content_type: 'product',
    value: price,
    currency: 'USD',
  });
};

// Track purchases (for future use)
export const trackFacebookPurchase = (productId: string, productName: string, price: number) => {
  trackFacebookEvent('Purchase', {
    content_name: productName,
    content_category: 'product',
    content_ids: [productId],
    content_type: 'product',
    value: price,
    currency: 'USD',
  });
};

// Track user registration
export const trackFacebookRegistration = (userType: 'user' | 'admin') => {
  trackFacebookEvent('CompleteRegistration', {
    content_name: userType,
    status: 'completed',
  });
};

// Track user login
export const trackFacebookLogin = (userType: 'user' | 'admin') => {
  trackFacebookEvent('Lead', {
    content_name: 'login',
    content_category: 'engagement',
    custom_data: {
      user_type: userType,
    },
  });
};

// React hook for Facebook Pixel
export const useFacebookPixel = () => {
  useEffect(() => {
    initFacebookPixel();
  }, []);

  return {
    trackFacebookEvent,
    trackFacebookAffiliateClick,
    trackFacebookProductView,
    trackFacebookPurchase,
    trackFacebookRegistration,
    trackFacebookLogin,
  };
};