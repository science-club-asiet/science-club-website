import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Run on every route except static assets, crawler endpoints, and images so
     * the auth session cookie stays fresh. Adjust if you add new public asset extensions.
     */
    "/((?!_next/static|_next/image|favicon.ico|icon.*|apple-icon.*|robots\\.txt|sitemap\\.xml|google.*\\.html|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico)$).*)",
  ],
};
