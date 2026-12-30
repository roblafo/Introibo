const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

/** Null until the environment variables are set. The app then runs for guests only. */
export const supabaseConfig = url && key ? { url, key } : null;

export const googleSignIn = process.env.NEXT_PUBLIC_GOOGLE_SIGN_IN !== "false";
