import { next } from "@vercel/functions";

// Simple password gate (HTTP basic auth). The username is ignored; the password is the
// SITE_PASSWORD environment variable. If it is not set, the site stays locked.
export const config = { matcher: "/(.*)" };

function same(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export default function middleware(request) {
  const pw = process.env.SITE_PASSWORD;
  if (!pw) return new Response("Site is locked: SITE_PASSWORD is not set.", { status: 503 });
  const h = request.headers.get("authorization") || "";
  if (h.startsWith("Basic ")) {
    let decoded = "";
    try { decoded = atob(h.slice(6)); } catch (e) {}
    const i = decoded.indexOf(":");
    if (i >= 0 && same(decoded.slice(i + 1), pw)) return next();
  }
  return new Response("Password required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Q1 2027 forecast", charset="UTF-8"', "Cache-Control": "no-store" },
  });
}
