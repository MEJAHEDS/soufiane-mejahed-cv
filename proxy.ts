import { NextRequest, NextResponse } from "next/server";

// Visitors from Egypt see the freelance page (public/eg/index.html) on "/".
// Everyone else sees the normal portfolio.
//   ?eg=1   -> force the Egypt page (handy for testing from France)
//   ?intl=1 -> force the normal portfolio (link in the Egypt page footer)
export function proxy(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  if (pathname === "/eg" || pathname === "/eg/") {
    return NextResponse.rewrite(new URL("/eg/index.html", req.url));
  }

  if (pathname !== "/") return NextResponse.next();
  if (searchParams.has("intl")) return NextResponse.next();

  const country = req.headers.get("x-vercel-ip-country");
  if (country === "EG" || searchParams.has("eg")) {
    const res = NextResponse.rewrite(new URL("/eg/index.html", req.url));
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/eg", "/eg/"],
};
