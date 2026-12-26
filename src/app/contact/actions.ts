"use server";

import { after } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { notifyInquiry } from "./notify";
import { spamReason } from "./spam";

export type InquiryInput = {
  name: string;
  email: string;
  company?: string;
  budget?: string;
  message: string;
  source?: string;
  heardFrom?: string;
  aiPrompt?: string;
  /** Hidden field; people never see it, bots fill it in. */
  website?: string;
  /** Milliseconds between the form rendering and submit. */
  elapsedMs?: number;
};

export type InquiryResult =
  | { ok: true; message: string; storage: "supabase" | "log" }
  | { ok: false; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitInquiry(input: InquiryInput): Promise<InquiryResult> {
  const name = input.name?.trim();
  const email = input.email?.trim();
  const message = input.message?.trim();

  if (!name || !email || !message) {
    return { ok: false, message: "Please provide your name, email, and a short description of your needs." };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }
  if (message.length < 10) {
    return { ok: false, message: "Please add a little more detail about your project." };
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const record = {
    name,
    email,
    company: input.company?.trim() || null,
    budget: input.budget?.trim() || null,
    message,
    source: input.source?.trim() || "jayporelabs.com",
    heard_from: input.heardFrom?.trim().slice(0, 64) || null,
    ai_prompt: input.aiPrompt?.trim().slice(0, 2000) || null,
  };

  // Bots get the normal success message so they don't adapt. Their rows are
  // kept with status "spam" for review, and no email is sent.
  const spam = spamReason({
    name,
    email,
    company: record.company,
    message,
    honeypot: input.website,
    elapsedMs: input.elapsedMs,
  });
  const success = {
    ok: true as const,
    message: "Thank you. We will reply within one business day.",
  };

  if (spam) {
    console.warn("[inquiry:spam]", spam, email);
    if (url && key) {
      const supabase = createClient(url, key, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const { error } = await supabase
        .from("inquiries")
        .insert({ ...record, status: "spam", notes: `auto-flagged: ${spam}` });
      if (error) console.error("[inquiry:spam-db-error]", error);
    }
    return { ...success, storage: url && key ? "supabase" : "log" };
  }

  if (!url || !key) {
    // Fallback: persist to the server log so nothing gets lost while Supabase
    // env vars are still being configured. Shape mirrors the DB row exactly.
    console.log(
      "[inquiry]",
      JSON.stringify({ at: new Date().toISOString(), ...record })
    );
    after(() => notifyInquiry(record));
    return {
      ok: true,
      storage: "log",
      message: "Thank you. We will reply within one business day.",
    };
  }

  try {
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await supabase
      .from("inquiries")
      .insert(record)
      .select("id")
      .single();
    if (error) {
      console.error("[inquiry:db-error]", error);
      return emailOnly(record, `database error: ${error.message}`);
    }
    // Saved first; email afterwards so a mail failure never loses an inquiry.
    after(() => notifyInquiry(record, data?.id));
    return {
      ok: true,
      storage: "supabase",
      message: "Thank you. We will reply within one business day.",
    };
  } catch (err) {
    console.error("[inquiry:exception]", err);
    return emailOnly(record, `exception: ${err instanceof Error ? err.message : String(err)}`);
  }
}

/**
 * The database could not be reached. Keep the inquiry anyway: write it to the
 * server log and email it to the team. Only if the email also fails does the
 * visitor see an error.
 */
async function emailOnly(record: Parameters<typeof notifyInquiry>[0], reason: string): Promise<InquiryResult> {
  console.log("[inquiry:unsaved]", JSON.stringify({ at: new Date().toISOString(), reason, ...record }));
  const sent = await notifyInquiry(
    record,
    undefined,
    `This inquiry was NOT saved to Supabase (${reason}). This email is the only copy.`
  );
  if (sent) {
    return { ok: true, storage: "log", message: "Thank you. We will reply within one business day." };
  }
  return {
    ok: false,
    message: "We could not send your message. Please email us directly at hello@jayporelabs.com.",
  };
}
