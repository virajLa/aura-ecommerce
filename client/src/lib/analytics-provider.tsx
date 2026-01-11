import { createContext, useContext, useEffect } from 'react';
import { initGA, trackEvent, trackAffiliateClick, trackProductView, trackUserRegistration, trackUserLogin, trackPageView } from './analytics';
import { initFacebookPixel, trackFacebookEvent, trackFacebookAffiliateClick, trackFacebookProductView, trackFacebookPurchase, trackFacebookRegistration, trackFacebookLogin } from './facebook-pixel';

// Analytics context
const AnalyticsContext = createContext({
  trackEvent: (action: string, parameters?: Record<string, any>) => {},
  trackAffiliateClick: (productId: string, merchant: string, productName: string, price: number) => {},
  trackProductView: (productId: string, productName: string, price: number) => {},
  trackUserRegistration: (userType: 'user' | 'admin') => {},
  trackUserLogin: (userType: 'user' | 'admin') => {},
  trackPageView: (url: string) => {},
  trackFacebookEvent: (event: string, parameters?: any) => {},
  trackFacebookAffiliateClick: (productId: string, merchant: string, productName: string, price: number) => {},
  trackFacebookProductView: (productId: string, productName: string, price: number) => {},
  trackFacebookPurchase: (productId: string, productName: string, price: number) => {},
  trackFacebookRegistration: (userType: 'user' | 'admin') => {},
  trackFacebookLogin: (userType: 'user' | 'admin') => {},
  trackConversion: (action: string, productId: string, merchant: string, productName: string, price: number) => {},
  trackProductInteraction: (action: 'view' | 'click', productId: string, productName: string, price: number) => {},
  trackUserEngagement: (action: 'register' | 'login', userType: 'user' | 'admin') => {},
});

export const AnalyticsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    // Initialize analytics only on client side
    if (typeof window !== 'undefined') {
      initGA();
      initFacebookPixel();
    }
  }, []);

  const analyticsValue = {
    trackEvent,
    trackAffiliateClick,
    trackProductView,
    trackUserRegistration,
    trackUserLogin,
    trackPageView,
    trackFacebookEvent,
    trackFacebookAffiliateClick,
    trackFacebookProductView,
    trackFacebookPurchase,
    trackFacebookRegistration,
    trackFacebookLogin,
    trackConversion: (action: string, productId: string, merchant: string, productName: string, price: number) => {
      trackAffiliateClick(productId, merchant, productName, price);
      trackFacebookAffiliateClick(productId, merchant, productName, price);
    },
    trackProductInteraction: (action: 'view' | 'click', productId: string, productName: string, price: number) => {
      if (action === 'view') {
        trackProductView(productId, productName, price);
        trackFacebookProductView(productId, productName, price);
      } else if (action === 'click') {
        trackEvent('product_click', {
          product_id: productId,
          product_name: productName,
          value: price,
        });
        trackFacebookEvent('Lead', {
          content_name: productName,
          content_category: 'product_click',
          content_ids: [productId],
          value: price,
          currency: 'USD',
        });
      }
    },
    trackUserEngagement: (action: 'register' | 'login', userType: 'user' | 'admin') => {
      if (action === 'register') {
        trackUserRegistration(userType);
        trackFacebookRegistration(userType);
      } else if (action === 'login') {
        trackUserLogin(userType);
        trackFacebookLogin(userType);
      }
    },
  };

  return (
    <AnalyticsContext.Provider value={analyticsValue}>
      {children}
    </AnalyticsContext.Provider>
  );
};

export const useAnalyticsContext = () => {
  const context = useContext(AnalyticsContext);
  return context;
};