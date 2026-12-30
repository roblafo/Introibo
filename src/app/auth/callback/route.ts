import { NextResponse, type NextRequest } from "next/server";
import { safePath } from "@/lib/safe-path";
import { getServerSupabase } from "@/lib/supabase/server";

/** Google sign-in and Supabase's default emails return here with a one-time code. */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const code = params.get("code");
  const supabase = await getServerSupabase();
  if (code && supabase) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(safePath(params.get("next")), request.url));
  }
  return NextResponse.redirect(new URL("/login?problem=link", request.url));
}
