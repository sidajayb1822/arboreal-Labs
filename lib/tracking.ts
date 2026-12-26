// Browser-only helpers. Every tag is managed inside Google Tag Manager; the site only pushes events.
type Event = Record<string, unknown> & { event: string };
declare global { interface Window { dataLayer?: Record<string, unknown>[]; google_tag_manager?: unknown } }

export function track(event: Event) {
  (window.dataLayer ||= []).push(event);
}

/** Push an event, then run `then` once GTM has fired its tags (or after 1s, or at once if GTM is not loaded). */
export function trackThen(event: Event, then: () => void) {
  let done = false;
  const finish = () => { if (!done) { done = true; then(); } };
  if (!window.google_tag_manager) { track(event); return finish(); }
  track({ ...event, eventCallback: finish, eventTimeout: 900 });
  setTimeout(finish, 1000);
}

const UTM_KEY = 'al-utm';
export const UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign'] as const;
export type Utm = Record<(typeof UTM_FIELDS)[number], string>;

/** Remember campaign tags for the visit, so they survive browsing to other pages. */
export function saveUtm() {
  const q = new URLSearchParams(location.search);
  if (!UTM_FIELDS.some((k) => q.get(k))) return;
  try { sessionStorage.setItem(UTM_KEY, JSON.stringify(Object.fromEntries(UTM_FIELDS.map((k) => [k, (q.get(k) || '').slice(0, 200)])))); } catch { /* storage blocked */ }
}
export function readUtm(): Utm {
  const empty: Utm = { utm_source: '', utm_medium: '', utm_campaign: '' };
  saveUtm();
  try { return { ...empty, ...JSON.parse(sessionStorage.getItem(UTM_KEY) || '{}') }; } catch { return empty; }
}
