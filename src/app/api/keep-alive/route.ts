import { createClient } from "@supabase/supabase-js";

// Supabase pauses free-plan projects after a week without database activity,
// which takes the contact form down. A daily Vercel schedule calls this route
// so the project always has recent activity.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return new Response("Supabase not configured", { status: 500 });

  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { error } = await supabase.from("inquiries").select("id", { head: true, count: "exact" }).limit(1);
  if (error) {
    console.error("[keep-alive] Supabase query failed", error);
    return new Response("Supabase unreachable", { status: 500 });
  }
  return new Response("ok");
}
