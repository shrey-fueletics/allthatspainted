// PostHog analytics, loaded on every page by CookieBanner.astro.
// Nothing is captured until the visitor clicks Accept on the cookie banner
// (PostHog's recommended "opted out by default" pattern). PostHog itself remembers
// the visitor's choice, so the banner only shows while the choice is still pending.
import posthog from 'posthog-js';

const key = import.meta.env.PUBLIC_POSTHOG_KEY;
const host = import.meta.env.PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com';

export const enabled = Boolean(key);

if (enabled) {
  posthog.init(key, {
    api_host: host,
    opt_out_capturing_by_default: true,
    // No PostHog cookie or browser storage either until the visitor accepts.
    opt_out_persistence_by_default: true,
    // Session replays mask everything typed into form fields (names, emails, phone numbers).
    session_recording: { maskAllInputs: true },
  });
}

export type Consent = 'granted' | 'denied' | 'pending';

export function consentStatus(): Consent {
  return enabled ? posthog.get_explicit_consent_status() : 'denied';
}

export function accept() {
  if (!enabled) return;
  // PostHog also records the page view of the page the visitor accepted on.
  posthog.opt_in_capturing();
}

export function decline() {
  if (enabled) posthog.opt_out_capturing();
}

/** Record a custom event. Does nothing unless the visitor accepted cookies. */
export function track(event: string, properties?: Record<string, unknown>) {
  if (enabled && posthog.has_opted_in_capturing()) posthog.capture(event, properties);
}
