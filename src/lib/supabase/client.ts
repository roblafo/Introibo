import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabaseConfig } from "./config";

let client: SupabaseClient | null = null;

/** One browser client for the whole app, or null when Supabase is not set up. */
export function getSupabase(): SupabaseClient | null {
  if (!supabaseConfig) return null;
  client ??= createBrowserClient(supabaseConfig.url, supabaseConfig.key);
  return client;
}
