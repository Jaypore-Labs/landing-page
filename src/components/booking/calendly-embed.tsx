"use client";

import Script from "next/script";
import { siteConfig } from "@/data/site";

/**
 * Inline Calendly scheduler for the free 15-minute consultation.
 * `source` is passed as a UTM campaign so each booking shows which page it
 * came from (contact page, or an industry landing page).
 */
export function CalendlyEmbed({ source = "contact" }: { source?: string }) {
  const params = new URLSearchParams({
    utm_source: "jayporelabs.com",
    utm_medium: "website",
    utm_campaign: source,
  });
  const url = `${siteConfig.bookingUrl}?${params.toString()}`;

  return (
    <div>
      <div
        className="calendly-inline-widget w-full min-w-[300px] h-[700px] md:h-[760px] bg-paper-light"
        data-url={url}
      />
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
      <p className="mt-4 text-sm text-ink-mute">
        Calendar not loading?{" "}
        <a href={url} target="_blank" rel="noopener" className="text-ink link-underline">
          Open the booking page
        </a>{" "}
        or email{" "}
        <a href={`mailto:${siteConfig.email}`} className="text-ink link-underline">
          {siteConfig.email}
        </a>
        .
      </p>
    </div>
  );
}
