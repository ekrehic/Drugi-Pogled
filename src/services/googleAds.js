import { cookieConsent } from './cookieConsent';

// Enabled for local verification; do not deploy before privacy and account review.
const GOOGLE_ADS_ENABLED = true;
const GOOGLE_ADS_ID = 'AW-16461670643';
const CONTACT_CONVERSION_DESTINATION = 'AW-16461670643/cP5ACICI3rcdEPPRxKk9';

// Acceptance of optional cookies alone does not establish the scope needed to
// grant ad_user_data. Keeping it denied may limit conversion measurement and
// modeling; review the consent scope and Google Ads configuration before activation.
const DENIED = {
  ad_storage: 'denied',
  analytics_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
};
const ACCEPTED = { ...DENIED, ad_storage: 'granted' };

let listening = false;
let started = false;
let ready = false;
let script;

function gtag() {
  window.dataLayer.push(arguments);
}

function clearAdvertisingCookies() {
  // Only known Google Ads first-party cookie names; HttpOnly and inaccessible
  // domain/path variants cannot be removed from JavaScript.
  const names = ['_gcl_au', '_gcl_aw', '_gcl_dc'];
  const hostParts = window.location.hostname.split('.');
  const domains = [''];
  for (let i = 0; i < hostParts.length - 1; i++) domains.push(hostParts.slice(i).join('.'));
  const segments = window.location.pathname.split('/').filter(Boolean);
  const paths = ['/'];
  segments.forEach((segment, index) => paths.push('/' + segments.slice(0, index + 1).join('/')));
  names.forEach(name => paths.forEach(path => domains.forEach(domain => {
    document.cookie = name + '=; Max-Age=0; path=' + path + (domain ? '; domain=' + domain : '');
  })));
}

function withdraw() {
  if (!started) return;
  ready = false;
  // Send a consent update to an initialized tag; if still loading, discard the
  // queued commands and reload before any further application events can fire.
  if (script) {
    if (script.dataset.loaded === 'true') gtag('consent', 'update', DENIED);
    else window.dataLayer.length = 0;
    script.onload = null;
    script.onerror = null;
    script.remove();
  }
  clearAdvertisingCookies();
  // Removing the element cannot stop code that has already executed. Reloading
  // also cancels an in-flight load as far as the browser allows.
  window.location.reload();
}

function start() {
  if (!GOOGLE_ADS_ENABLED || started || cookieConsent.getChoice() !== 'accepted') return;
  started = true;
  try {
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', DENIED);
    gtag('consent', 'update', ACCEPTED);
    gtag('js', new Date());
    gtag('config', GOOGLE_ADS_ID, {
      allow_ad_personalization_signals: false,
      allow_google_signals: false,
      restricted_data_processing: true,
      send_page_view: false,
      url_passthrough: false,
      page_location: window.location.origin + '/',
      page_referrer: '',
      page_title: 'Drugi Pogled',
    });
    script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GOOGLE_ADS_ID);
    script.onload = () => {
      script.dataset.loaded = 'true';
      if (cookieConsent.getChoice() === 'accepted') ready = true;
    };
    script.onerror = () => {
      ready = false;
      // No retries or conversion queue: a tracking failure must not affect the site.
      script.remove();
      script = null;
    };
    document.head.appendChild(script);
  } catch (_) {
    ready = false;
  }
}

export function initializeGoogleAds() {
  if (!GOOGLE_ADS_ENABLED || listening) return;
  listening = true;
  cookieConsent.subscribe(choice => {
    if (choice === 'accepted') start();
    else withdraw();
  });
  start();
}

// Capture eligibility for one validated submission attempt. This does not
// confirm that Netlify received the form. Never pass form data to this service.
export function createContactSubmissionAttemptTracker() {
  const eligible = GOOGLE_ADS_ENABLED && cookieConsent.getChoice() === 'accepted';
  let handled = false;
  return () => {
    if (handled) return;
    handled = true;
    if (!eligible || !ready || cookieConsent.getChoice() !== 'accepted') return;
    try {
      gtag('event', 'conversion', { send_to: CONTACT_CONVERSION_DESTINATION });
    } catch (_) {
      // Tracking must never change the form outcome.
    }
  };
}
