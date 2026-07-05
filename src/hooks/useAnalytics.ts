import { useEffect } from "react";

export type AnalyticsEvent =
  | "landing_visit"
  | "hero_cta_click"
  | "scroll_25"
  | "scroll_50"
  | "scroll_75"
  | "scroll_90"
  | "waitlist_signup"
  | "contact_click"
  | "linkedin_click"
  | "faq_open";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as
  | string
  | undefined;

function loadGtag(measurementId: string) {
  if (document.getElementById("ga4-script")) return;

  const script = document.createElement("script");
  script.id = "ga4-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args: unknown[]) => {
    window.dataLayer!.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);
}

export function trackEvent(
  event: AnalyticsEvent,
  params?: Record<string, unknown>
) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", event, params);
}

function useScrollTracking() {
  useEffect(() => {
    const thresholds = [25, 50, 75, 90] as const;
    const fired = new Set<number>();

    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = max > 0 ? (window.scrollY / max) * 100 : 0;

      for (const threshold of thresholds) {
        if (scrolled >= threshold && !fired.has(threshold)) {
          fired.add(threshold);
          trackEvent(`scroll_${threshold}` as AnalyticsEvent);
        }
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}

export function useAnalytics() {
  useEffect(() => {
    if (GA_MEASUREMENT_ID) loadGtag(GA_MEASUREMENT_ID);
    trackEvent("landing_visit");
  }, []);

  useScrollTracking();
}
