import { NextResponse, type NextRequest } from "next/server";
import { launchPage } from "@/lib/launch-page";

// Until this moment every page shows the New Year countdown; afterwards the site opens by itself.
const LAUNCH_AT = Date.parse(process.env.LAUNCH_AT ?? "2027-01-01T00:00:00+05:30");
// Opening any page with ?preview=<key> shows the full site early in that browser.
const PREVIEW_KEY = "daepl2027";
const PREVIEW_COOKIE = "daepl-preview";

export function proxy(request: NextRequest) {
  const now = Date.now();
  if (!(now < LAUNCH_AT)) return NextResponse.next();

  if (request.nextUrl.searchParams.get("preview") === PREVIEW_KEY) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("preview");
    const response = NextResponse.redirect(url);
    response.cookies.set(PREVIEW_COOKIE, PREVIEW_KEY, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 172800 });
    response.headers.set("Cache-Control", "no-store");
    return response;
  }
  if (request.cookies.get(PREVIEW_COOKIE)?.value === PREVIEW_KEY) return NextResponse.next();

  return new NextResponse(launchPage({ now, launchAt: LAUNCH_AT, origin: request.nextUrl.origin }), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
      "X-Robots-Tag": "noindex",
    },
  });
}

// Pages only: build files and anything with an extension (images, videos, robots.txt) pass straight through
export const config = { matcher: ["/((?!_next/|.*\\.[^/]+$).*)"] };
