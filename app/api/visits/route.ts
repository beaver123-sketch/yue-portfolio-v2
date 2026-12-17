import { randomUUID, createHmac } from "node:crypto";
import { list, put } from "@vercel/blob";
import { isEditor, reply, sameOrigin } from "@/lib/editor";
import { areas, type Area, type Visit } from "@/lib/visit-areas";

export const dynamic = "force-dynamic";
const prefix = "visits-v1/";
const lifetime = 30;
const labels = Object.keys(areas) as Area[];
const ready = () => !!process.env.BLOB_READ_WRITE_TOKEN && !!process.env.PORTFOLIO_EDITOR_PASSWORD;

// Only an inert byte is stored. The entry section is encoded as a keyed tag
// so neither the public object nor its URL contains the visitor's route.
function tag(id: string, area: Area) {
  return createHmac("sha256", process.env.BLOB_READ_WRITE_TOKEN!)
    .update(prefix + id + "/" + area).digest("hex").slice(0, 16);
}

let windowStart = 0;
let writes = 0;
export async function POST(request: Request) {
  if (!sameOrigin(request)) return reply({}, 403);
  const area = labels.find(key => key === request.headers.get("x-visit-area"));
  if (!area) return reply({}, 400);
  if (!ready()) return reply({}, 503);
  if (await isEditor() || /bot|spider|crawler|preview|headless|lighthouse/i.test(request.headers.get("user-agent") ?? "")) {
    return new Response(null, {status: 204});
  }
  // Bound bursts on each function instance. No visitor identifiers or IPs.
  const now = Date.now();
  if (now - windowStart >= 60_000) { windowStart = now; writes = 0; }
  if (++writes > 60) return reply({}, 429);
  try {
    const id = randomUUID();
    await put(prefix + id + "." + tag(id, area), "1", {
      access: "public", contentType: "text/plain", ttlDays: lifetime, addRandomSuffix: false,
    });
    return new Response(null, {status: 201});
  } catch {
    return reply({}, 503);
  }
}

export async function GET() {
  if (!await isEditor()) return reply({}, 403);
  if (!ready()) return reply({}, 503);
  try {
    const cutoff = Date.now() - lifetime * 86_400_000;
    const visits: Visit[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({prefix, cursor, limit: 1000});
      for (const blob of page.blobs) {
        const time = blob.uploadedAt.getTime();
        if (time < cutoff) continue;
        const [id, value] = blob.pathname.slice(prefix.length).split(".");
        const area = labels.find(key => tag(id, key) === value);
        if (area) visits.push({time, area});
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    visits.sort((a, b) => b.time - a.time);
    return reply({visits});
  } catch {
    return reply({}, 503);
  }
}
