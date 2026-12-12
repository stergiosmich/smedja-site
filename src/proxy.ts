import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

// Coming-soon gate: on the real domain (smedja.gr / www) every page shows the
// coming-soon page until SITE_LIVE=1 is set in Vercel. *.vercel.app URLs and
// localhost always show the full site, for previews.
const GATED_HOST = /(^|\.)smedja\.gr$/;

export default function proxy(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").split(":")[0];
  if (process.env.SITE_LIVE !== "1" && GATED_HOST.test(host)) {
    const path = req.nextUrl.pathname;
    const locale = path === "/en" || path.startsWith("/en/") ? "en" : "el";
    const url = req.nextUrl.clone();
    url.pathname = `/${locale}/coming-soon`;
    return NextResponse.rewrite(url);
  }
  const res = intl(req);
  // Preview/deployment URLs duplicate the real site: keep them out of Google.
  if (host.endsWith(".vercel.app")) res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
