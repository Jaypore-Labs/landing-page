"use client";

/**
 * Google Analytics, started only when the visitor may be counted (see components/count-visits.tsx).
 * Never pass anything a visitor typed: no email, no website, no text from a form.
 */
export const GA = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "jaypore-count", MONTHS_13 = 34_190_000;

type Win = Window & { dataLayer?: unknown[]; [off: `ga-disable-${string}`]: boolean };
const win = () => window as unknown as Win;

let running = false, loaded = false;
const watchers = new Set<() => void>();
const set = (now: boolean) => {
  running = now;
  watchers.forEach((tell) => tell());
};

/** Google's tag reads the arguments object itself. A plain array is ignored. */
function gtag(...args: unknown[]): void;
function gtag() {
  // eslint-disable-next-line prefer-rest-params
  (win().dataLayer ??= []).push(arguments);
}


export const counting = () => running;
export function watch(tell: () => void) {
  watchers.add(tell);
  return () => void watchers.delete(tell);
}

/** What this visitor chose before, if they did. */
export function choice(): "yes" | "no" | null {
  try {
    const said = localStorage.getItem(KEY);
    return said === "yes" || said === "no" ? said : null;
  } catch {
    return null;
  }
}

export function choose(said: "yes" | "no") {
  try {
    localStorage.setItem(KEY, said);
  } catch {
    // Storage is blocked: the choice holds until the page is closed.
  }
  if (said === "yes") start();
  else stop();
}

export function start() {
  if (!GA || running) return;
  win()[`ga-disable-${GA}`] = false;
  if (!loaded) {
    loaded = true;
    // Counting only. Nothing for ads, and nothing that builds a profile.
    gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    gtag("set", { allow_google_signals: false, allow_ad_personalization_signals: false });
    gtag("js", new Date());
    gtag("config", GA, { cookie_expires: MONTHS_13 });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA}`;
    document.head.append(script);
  } else gtag("consent", "update", { analytics_storage: "granted" });
  set(true);
}

function stop() {
  if (loaded) gtag("consent", "update", { analytics_storage: "denied" });
  if (GA) win()[`ga-disable-${GA}`] = true;
  const parts = location.hostname.split("."), homes = ["", ...parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (/^_ga(_|$)/.test(name)) for (const home of homes) document.cookie = `${name}=; path=/; max-age=0${home}`;
  }
  set(false);
}
