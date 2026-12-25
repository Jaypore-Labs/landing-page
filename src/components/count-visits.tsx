"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { choice, choose, counting, GA, start, watch } from "@/lib/track";

/** Asks /api/region whether this visitor's country expects a yes before counting. */
const mustAsk = () =>
  fetch("/api/region")
    .then((res) => res.json())
    .then((said: { ask?: boolean }) => said.ask !== false)
    .catch(() => true);

/**
 * Counts visits with Google Analytics. Where people expect to be asked
 * (EU/EEA, UK, Switzerland, Canada, or country unknown), nothing loads before
 * they say yes. A browser's Global Privacy Control signal counts as no.
 */
export function CountVisits() {
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    if (!GA) return;
    let left = false;
    const said = choice();
    if (said === "yes") start();
    else if (said !== "no" && !("globalPrivacyControl" in navigator && navigator.globalPrivacyControl))
      mustAsk().then((ask) => {
        // The visitor may have used the switch on the privacy page in the meantime.
        if (left || choice()) return;
        if (ask) setAsking(true);
        else start();
      });
    const done = watch(() => setAsking(false));
    return () => {
      left = true;
      done();
    };
  }, []);

  if (!asking) return null;
  return (
    <section
      aria-label="Counting visits"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl border border-line-strong border-t-[3px] border-t-accent bg-paper-light p-5 shadow-2xl sm:inset-x-auto sm:left-6 sm:bottom-6"
    >
      <h2 className="text-[15px] font-semibold text-ink">May we count your visit?</h2>
      <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">
        Google Analytics shows us which pages are useful. No ads, no profiles.{" "}
        <a href="/privacy#counting" className="text-accent-ink underline underline-offset-4">
          Privacy
        </a>
      </p>
      {/* Both answers look the same on purpose: neither is pushed. */}
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => choose("yes")}
          className="border border-line-strong px-4 py-2 text-[14px] font-medium text-ink hover:border-ink transition-colors"
        >
          Yes, count me
        </button>
        <button
          type="button"
          onClick={() => choose("no")}
          className="border border-line-strong px-4 py-2 text-[14px] font-medium text-ink hover:border-ink transition-colors"
        >
          No, thanks
        </button>
      </div>
    </section>
  );
}

/** On the privacy page: see and change the choice at any time. */
export function CountSwitch() {
  const on = useSyncExternalStore(watch, counting, () => false);
  if (!GA) return null;
  return (
    <span className="mt-4 flex flex-wrap items-center gap-4">
      <span role="status">
        Counting is <b className="text-ink">{on ? "on" : "off"}</b> in this browser.
      </span>
      <button
        type="button"
        onClick={() => choose(on ? "no" : "yes")}
        className="border border-line-strong px-3 py-1.5 text-[14px] text-ink hover:border-ink transition-colors"
      >
        {on ? "Turn it off" : "Turn it on"}
      </button>
    </span>
  );
}
