type SpamInput = {
  name: string;
  email: string;
  company: string | null;
  message: string;
  honeypot?: string;
  elapsedMs?: number;
};

// A single token of 12+ letters with no spaces and lots of upper/lower case
// switches, e.g. "vdEHwiPfcuUgNKkpkziOV". Real names and messages don't look
// like this.
function looksRandom(value: string) {
  const v = value.trim();
  if (v.length < 12 || /\s/.test(v) || !/^[A-Za-z]+$/.test(v)) return false;
  let switches = 0;
  for (let i = 1; i < v.length; i++) {
    const a = v[i - 1], b = v[i];
    if ((a === a.toUpperCase()) !== (b === b.toUpperCase())) switches++;
  }
  return switches >= 4;
}

// Gmail ignores dots, so bots spray addresses like a.p.ukam.iy.i.x.4.7.1@gmail.com.
function dottedGmail(email: string) {
  const [local, domain] = email.toLowerCase().split("@");
  if (domain !== "gmail.com" && domain !== "googlemail.com") return false;
  return (local.match(/\./g) || []).length >= 4;
}

/** Returns why a submission looks like a bot, or null if it looks human. */
export function spamReason(input: SpamInput): string | null {
  if (input.honeypot && input.honeypot.trim()) return "honeypot";
  if (typeof input.elapsedMs === "number" && input.elapsedMs < 3000) return "too-fast";

  const signals: string[] = [];
  if (looksRandom(input.name)) signals.push("random-name");
  if (looksRandom(input.message)) signals.push("random-message");
  if (input.company && looksRandom(input.company.replace(/\s+(LLC|Inc|Ltd)\.?$/i, ""))) signals.push("random-company");
  if (dottedGmail(input.email)) signals.push("dotted-gmail");

  // One odd field could be a real person; two or more is a bot.
  return signals.length >= 2 ? signals.join(",") : null;
}
