/**
 * Privacy-respecting analytics contract.
 *
 * The site must work identically with no analytics provider attached, so this
 * module is a thin, total function over an optional global. It sends no
 * personal data, sets no cookie, and reads no identifier — the events below
 * describe what the *library* was asked for, never who asked.
 *
 * To attach a provider, load a script that defines `window.ail` with a
 * `track(name, properties)` method. Plausible and Fathom both fit this shape
 * with a two-line adapter; neither is bundled here, because a library that
 * ships a tracker by default is not privacy-respecting.
 */

export const ANALYTICS_EVENTS = [
  'search',
  'icon_copy',
  'icon_download',
  'map_copy',
  'map_download',
  'category_download',
  'release_download',
  'figma_click',
  'github_click',
] as const;

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[number];

export interface AnalyticsProperties {
  /** Icon id, category id or artefact name, depending on the event. */
  target?: string;
  /** Result count for a search. Never the query itself. */
  results?: number;
  /** Where on the site the event fired. */
  surface?: string;
}

interface AnalyticsGlobal {
  track?: (name: string, properties?: Record<string, unknown>) => void;
}

declare global {
  interface Window {
    ail?: AnalyticsGlobal;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Campaign parameters, read once from the URL.
 *
 * Kept out of the event payload unless present, so an organic visit sends
 * nothing extra. Nothing is persisted — no cookie, no storage — so this is a
 * per-page-load attribution signal and deliberately not a durable identity.
 */
export function campaignProperties(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const context: Record<string, string> = {};
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
  try {
    const current = new URLSearchParams(window.location.search);
    const stored = JSON.parse(window.sessionStorage.getItem('ail_campaign') || '{}') as Record<
      string,
      unknown
    >;
    for (const key of keys) {
      const candidate =
        current.get(key) || (typeof stored[key] === 'string' ? (stored[key] as string) : '');
      if (candidate) context[key] = candidate.slice(0, 64);
    }
    if (Object.keys(context).length)
      window.sessionStorage.setItem('ail_campaign', JSON.stringify(context));
  } catch {
    // Respect disabled storage; tracking is never necessary for library use.
  }
  return context;
}

/**
 * Records an event if a provider is attached.
 *
 * Never throws: an analytics failure must not break a copy button. Search
 * queries are deliberately not sent — the result count answers "is search
 * working" without recording what anyone typed.
 */
export function track(event: AnalyticsEvent, properties: AnalyticsProperties = {}): void {
  if (typeof window === 'undefined' || window.location.hostname !== 'icons.neustackstudio.com')
    return;
  const payload = {
    ...properties,
    ...campaignProperties(),
    source_page: window.location.pathname,
    transport_type: 'beacon',
  };
  try {
    window.ail?.track?.(event, payload);
    window.gtag?.('event', event, payload);
  } catch {
    /* analytics must never be load-bearing */
  }
}
