import { NextRequest, NextResponse } from "next/server";

// Country-specific freelance pages, served on "/" by visitor IP country.
// Everyone else sees the normal portfolio.
//   ?eg=1 / ?ma=1 -> force the Egypt / Morocco page (handy for testing)
//   ?intl=1       -> force the normal portfolio (link in the pages' footer)
const PAGES: Record<string, string> = {
  EG: "/eg/index.html",
  MA: "/ma/index.html",
};

export function proxy(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  if (pathname === "/eg" || pathname === "/eg/") {
    return NextResponse.rewrite(new URL(PAGES.EG, req.url));
  }
  if (pathname === "/ma" || pathname === "/ma/") {
    return NextResponse.rewrite(new URL(PAGES.MA, req.url));
  }

  if (pathname !== "/") return NextResponse.next();
  if (searchParams.has("intl")) return NextResponse.next();

  let target: string | undefined;
  if (searchParams.has("eg")) target = PAGES.EG;
  else if (searchParams.has("ma")) target = PAGES.MA;
  else target = PAGES[req.headers.get("x-vercel-ip-country") ?? ""];

  if (target) {
    const res = NextResponse.rewrite(new URL(target, req.url));
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/eg", "/eg/", "/ma", "/ma/"],
};
