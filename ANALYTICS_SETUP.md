# Analytics Integration Setup Guide

This guide will help you set up Google Analytics 4 and Facebook Pixel tracking for your Aura-Commerce application.

## Google Analytics 4 Setup

### 1. Create a Google Analytics 4 Property
1. Go to [Google Analytics](https://analytics.google.com/)
2. Click "Create Property"
3. Choose "Web" as your platform
4. Enter your website details
5. Copy your Measurement ID (format: G-XXXXXXXXXX)

### 2. Configure Tracking ID
In `client/src/lib/analytics.ts`, replace the placeholder:
```typescript
export const GA_TRACKING_ID = 'G-XXXXXXXXXX'; // Replace with your actual GA4 Measurement ID
```

## Facebook Pixel Setup

### 1. Create a Facebook Pixel
1. Go to [Facebook Events Manager](https://business.facebook.com/events_manager/)
2. Click "Connect Data Sources"
3. Choose "Web" and select "Facebook Pixel"
4. Follow the setup wizard
5. Copy your Pixel ID

### 2. Configure Pixel ID
In `client/src/lib/facebook-pixel.ts`, replace the placeholder:
```typescript
export const FB_PIXEL_ID = 'YOUR_PIXEL_ID'; // Replace with your actual Facebook Pixel ID
```

## Custom Conversion Events

The analytics integration includes the following custom events:

### Google Analytics 4 Events
- `affiliate_click`: Tracks when users click affiliate links
- `view_item`: Tracks product detail page views
- `sign_up`: Tracks user registrations
- `login`: Tracks user logins

### Facebook Pixel Events
- `Lead`: Tracks affiliate clicks and user engagement
- `ViewContent`: Tracks product views
- `Purchase`: Available for future purchase tracking
- `CompleteRegistration`: Tracks user registrations

## Testing Your Setup

### 1. Google Analytics
1. Open your website in a browser
2. Open browser developer tools (F12)
3. Go to Network tab
4. Look for requests to `google-analytics.com` or `googletagmanager.com`
5. Check that your Measurement ID appears in the requests

### 2. Facebook Pixel
1. Install the [Facebook Pixel Helper](https://chrome.google.com/webstore/detail/facebook-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc) Chrome extension
2. Visit your website
3. The extension should show your Pixel ID and fired events

## Conversion Tracking

### Affiliate Click Tracking
- Automatically tracks when users click affiliate links
- Includes product ID, merchant, product name, and price
- Sent to both Google Analytics and Facebook Pixel

### User Engagement Tracking
- Registration events with user type (user/admin)
- Login events with user type
- Product view events with detailed product information

## Privacy Considerations

- Analytics tracking only occurs after user consent (if implemented)
- No personally identifiable information is tracked
- Respect local privacy regulations (GDPR, CCPA, etc.)
- Consider implementing cookie consent banners

## Troubleshooting

### Common Issues:
1. **Events not firing**: Check that IDs are correctly set and scripts are loading
2. **Facebook Pixel not detected**: Ensure Pixel Helper extension is installed and Pixel ID is correct
3. **Google Analytics not working**: Verify Measurement ID format and network requests

### Debug Mode:
- Google Analytics: Add `?gtag_debug=true` to your URL
- Facebook Pixel: Use Pixel Helper extension for detailed event information

## Advanced Configuration

### Custom Event Parameters
You can extend the tracking by adding custom parameters to events:

```typescript
analytics.trackEvent('custom_event', {
  custom_parameter: 'value',
  another_param: 123
});
```

### Conditional Tracking
You can conditionally track events based on user preferences:

```typescript
if (userConsentedToAnalytics) {
  analytics.trackEvent('page_view');
}
```

## Support

For issues with analytics setup, check:
- [Google Analytics Help Center](https://support.google.com/analytics)
- [Facebook Pixel Documentation](https://developers.facebook.com/docs/facebook-pixel/)
- [Google Tag Manager Documentation](https://support.google.com/tagmanager)