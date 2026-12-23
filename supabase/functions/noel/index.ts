// Noel's only backend. The tables and the bucket are closed to the public, so everything goes through here.
// POST        wrap a gift, returns {id}
// GET ?id=    the gift, with one-hour links to its photo and voice note. A locked gift returns names only.
// GET ?meta=  the names, for link previews
// GET ?og=    the link preview picture
// POST ?do=sweep  deletes expired gifts and their files (safe to call by anyone: it only touches expired ones)
import { createClient } from "jsr:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const box = db.storage.from("noel");
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "GET, POST, OPTIONS" };
const out = (o: unknown, status = 200, cache = "no-store") => new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": cache } });
const ID = /^[A-Za-z0-9]{12}$/;
const AB = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
function newId() {
  let s = "";
  while (s.length < 12) for (const b of crypto.getRandomValues(new Uint8Array(24))) if (b < AB.length * 4 && s.length < 12) s += AB[b % AB.length];
  return s;
}
const txt = (v: unknown, n: number) => String(v ?? "").replace(/\r/g, "").replace(/[\u0000-\u0009\u000b-\u001f\u202a-\u202e\u2066-\u2069]/g, "").replace(/\n{3,}/g, "\n\n").trim().slice(0, n);
function bytes(b: unknown, max: number) {
  if (typeof b !== "string" || b.length > max * 1.4) return null;
  try { const u = Uint8Array.from(atob(b), (c) => c.charCodeAt(0)); return u.length > 100 && u.length <= max ? u : null; } catch { return null; }
}
const isJpeg = (u: Uint8Array) => u[0] === 0xff && u[1] === 0xd8 && u[2] === 0xff;
function audioType(u: Uint8Array) {
  if (u[0] === 0x1a && u[1] === 0x45 && u[2] === 0xdf && u[3] === 0xa3) return "audio/webm";
  if (u[4] === 0x66 && u[5] === 0x74 && u[6] === 0x79 && u[7] === 0x70) return "audio/mp4";
  if (u[0] === 0x4f && u[1] === 0x67 && u[2] === 0x67 && u[3] === 0x53) return "audio/ogg";
  return "";
}
async function sweep() {
  await db.from("noel_hits").delete().lt("at", new Date(Date.now() - 864e5).toISOString());
  const { data } = await db.from("noels").select("id").lt("expires_at", new Date().toISOString()).limit(200);
  let n = 0;
  for (const r of data ?? []) {
    const { data: fs } = await box.list(r.id);
    if (fs?.length) { const { error } = await box.remove(fs.map((f) => `${r.id}/${f.name}`)); if (error) continue; }
    await db.from("noels").delete().eq("id", r.id); n++;
  }
  return n;
}
async function find(id: string | null) {
  if (!id || !ID.test(id)) return null;
  const { data, error } = await db.from("noels").select("*").eq("id", id).gt("expires_at", new Date().toISOString()).maybeSingle();
  if (error) throw error;
  return data;
}
async function create(req: Request) {
  if (Number(req.headers.get("content-length") ?? 0) > 7e6) return out({ error: "big" }, 413);
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim();
  const h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip + Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"))));
  const who = [...h.slice(0, 12)].map((b) => b.toString(16).padStart(2, "0")).join("");
  const { count } = await db.from("noel_hits").select("*", { count: "exact", head: true }).eq("who", who).gt("at", new Date(Date.now() - 36e5).toISOString());
  if ((count ?? 0) >= 40) return out({ error: "slow" }, 429);
  let b; try { b = await req.json(); } catch { return out({ error: "bad" }, 400); }
  const d: Record<string, unknown> = { g: b?.g === "es" ? "es" : "en", to: txt(b?.to, 24).replace(/\n/g, " "), fr: txt(b?.fr, 24).replace(/\n/g, " "), w: Math.min(3, Math.max(0, Number(b?.w) | 0)) };
  if (!d.to || !d.fr) return out({ error: "names" }, 400);
  const id = newId(), files: [string, Uint8Array, string][] = [], items: unknown[] = [], seen = new Set();
  for (const i of (Array.isArray(b.items) ? b.items : []).slice(0, 5)) {
    if (!i || seen.has(i.k)) continue; seen.add(i.k);
    if (i.k === "letter") { const t = txt(i.t, 600); if (t) items.push({ k: "letter", t }); }
    if (i.k === "promise") { const t = txt(i.t, 80); if (t) items.push({ k: "promise", t }); }
    if (i.k === "photo") { const u = bytes(i.b, 2.5e6); if (!u || !isJpeg(u)) return out({ error: "photo" }, 400); files.push(["photo.jpg", u, "image/jpeg"]); items.push({ k: "photo", c: txt(i.c, 80), r: Math.min(2, Math.max(0.5, Number(i.r) || 1)) }); }
    if (i.k === "voice") { const u = bytes(i.b, 2.5e6), t = u ? audioType(u) : ""; if (!u || !t) return out({ error: "voice" }, 400); files.push(["voice", u, t]); items.push({ k: "voice", c: txt(i.c, 60), s: Math.min(61, Math.max(1, Math.round(Number(i.s) || 1))), p: (Array.isArray(i.p) ? i.p : []).slice(0, 28).map((x: unknown) => Math.min(100, Math.max(0, Number(x) | 0))) }); }
    if (i.k === "link") { let u; try { u = new URL(String(i.u)); } catch { return out({ error: "link" }, 400); } if (u.protocol !== "https:" || u.href.length > 600 || u.username || u.password) return out({ error: "link" }, 400); items.push({ k: "link", u: u.href, t: txt(i.t, 40), n: txt(i.n, 90) }); }
  }
  if (!items.length) return out({ error: "empty" }, 400);
  d.items = items;
  const og = bytes(b.og, 6e5); if (og && isJpeg(og)) files.push(["og.jpg", og, "image/jpeg"]);
  let open: string | null = null;
  if (b.open) { const t = new Date(b.open).getTime(); if (t > Date.now() && t < Date.UTC(2026, 11, 27)) open = new Date(t).toISOString(); }
  await db.from("noel_hits").insert({ who });
  const ups = await Promise.all(files.map(([n, u, t]) => box.upload(`${id}/${n}`, u, { contentType: t })));
  const bad = ups.find((u) => u.error);
  const ins = bad ? { error: bad.error } : await db.from("noels").insert({ id, data: d, open_at: open });
  if (ins.error) { console.error(ins.error); await box.remove(files.map((f) => `${id}/${f[0]}`)); return out({ error: "save" }, 500); }
  return out({ id });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  const q = new URL(req.url).searchParams;
  try {
    if (req.method === "POST") return q.get("do") === "sweep" ? out({ swept: await sweep() }) : await create(req);
    if (q.has("og")) {
      const r = await find(q.get("og")), f = r && (await box.download(`${r.id}/og.jpg`)).data;
      return f ? new Response(f, { headers: { ...CORS, "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400" } }) : out({ error: "gone" }, 404);
    }
    const r = await find(q.get("meta") ?? q.get("id"));
    if (!r) return out({ error: "gone" }, 404);
    const names = { g: r.data.g, to: r.data.to, fr: r.data.fr, w: r.data.w };
    if (q.has("meta")) return out(names, 200, "public, max-age=300");
    if (r.open_at && new Date(r.open_at).getTime() > Date.now()) return out({ ...names, open: r.open_at, now: new Date().toISOString() });
    const items = await Promise.all(r.data.items.map(async (i: { k: string }) => {
      if (i.k !== "photo" && i.k !== "voice") return i;
      const { data } = await box.createSignedUrl(`${r.id}/${i.k === "photo" ? "photo.jpg" : "voice"}`, 3600);
      return { ...i, url: data?.signedUrl };
    }));
    return out({ ...names, items });
  } catch (e) { console.error(e); return out({ error: "down" }, 500); }
});
