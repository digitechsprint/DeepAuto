import { LAUNCH_AT } from "@/lib/launch-at";

/*
 * Live visitor counter: people on the site right now, and total visits.
 * The numbers are kept in an Upstash Redis store. Connecting one in
 * Vercel > Project > Storage adds these settings by itself:
 *   KV_REST_API_URL and KV_REST_API_TOKEN
 *   (or UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN)
 * Until then this answers 204 and the counter stays hidden.
 * Only a random number per visit is stored, for about two minutes. No
 * names, IP addresses or pages.
 */
export const dynamic = "force-dynamic";

const LIVE = "daepl:live";
// Visits made while testing stay under their own name, so the public total starts from 0 at launch.
// Never rename or delete the launch one: it is the running total.
const TEST_VISITS = "daepl:visits";
const LAUNCH_VISITS = "daepl:visits:since-launch";
const WINDOW = 130_000; // a visitor counts as "here now" for this long after the last signal

const nothing = () => new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return nothing();

  // Only our own pages may add to the count.
  const from = request.headers.get("sec-fetch-site");
  if (from && from !== "same-origin") return new Response(null, { status: 403 });

  const body = (await request.json().catch(() => null)) as { id?: unknown; first?: unknown } | null;
  const id = body?.id;
  if (typeof id !== "string" || !/^[a-z0-9-]{16,40}$/.test(id)) return new Response(null, { status: 400 });

  const now = Date.now();
  const VISITS = now < LAUNCH_AT ? TEST_VISITS : LAUNCH_VISITS;
  try {
    const response = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify([
        ["ZADD", LIVE, now, id],
        ["ZREMRANGEBYSCORE", LIVE, 0, now - WINDOW],
        ["ZCARD", LIVE],
        body?.first === true ? ["INCR", VISITS] : ["GET", VISITS],
      ]),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`store answered ${response.status}`);
    const results = (await response.json()) as { result?: unknown }[];
    const live = Number(results[2]?.result);
    const visits = Number(results[3]?.result);
    if (!Number.isFinite(live) || !Number.isFinite(visits)) throw new Error("store gave no numbers");
    return Response.json({ live: Math.max(1, live), visits: Math.max(1, visits) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Visitor counter:", error instanceof Error ? error.message : error);
    return nothing();
  }
}
