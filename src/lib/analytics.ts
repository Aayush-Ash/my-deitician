export const CONSENT_STORAGE_KEY = 'nbl_cookie_consent';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: 'book_consultation' | 'quiz_completed' | 'newsletter_subscribe' | 'program_view' | 'social_share',
  params?: Record<string, string | number>
) {
  if (typeof window === 'undefined') return;
  try {
    const consent = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (consent !== 'all') return;

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
    if (typeof window.fbq === 'function') {
      const metaEvent =
        eventName === 'book_consultation'
          ? 'Schedule'
          : eventName === 'quiz_completed'
          ? 'Lead'
          : 'ViewContent';
      window.fbq('track', metaEvent, params || {});
    }
  } catch {
    // Ignore storage access failures in strict privacy browsers
  }
}
