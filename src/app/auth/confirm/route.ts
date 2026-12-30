import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { safePath } from "@/lib/safe-path";
import { getServerSupabase } from "@/lib/supabase/server";

/**
 * For the optional email templates in the README. Unlike the callback, these
 * links also work when opened on a different device from the one that asked.
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const token_hash = params.get("token_hash");
  const type = params.get("type") as EmailOtpType | null;
  const supabase = await getServerSupabase();
  if (token_hash && type && supabase) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash });
    if (!error) return NextResponse.redirect(new URL(safePath(params.get("next")), request.url));
  }
  return NextResponse.redirect(new URL("/login?problem=link", request.url));
}
