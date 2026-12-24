// Stores one JSON file per Family Code in Vercel Blob. Needs a Blob store connected to the project
// (see README), which provides BLOB_READ_WRITE_TOKEN.
// A save names the version (etag) it was based on. If another device saved since, the answer is 409 with the
// newer copy, and the app combines the two (src/save.js). Nothing is overwritten unseen.
import { put, head, BlobNotFoundError, BlobPreconditionFailedError } from "@vercel/blob";

const json = (body, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });
const pathOf = (code) => `progress/${encodeURIComponent(code)}.json`;
const validCode = (code) => typeof code === "string" && code.length >= 4 && code.length <= 64;

async function read(code) {
  let meta;
  try { meta = await head(pathOf(code)); } catch (e) {
    if (e instanceof BlobNotFoundError) return { data: null, etag: null };
    throw e;
  }
  // Vercel's cache can hold the old file for a minute after a save; a new address per version gets past it
  const file = await fetch(`${meta.url}?v=${encodeURIComponent(meta.etag)}`);
  if (!file.ok) throw new Error(`stored file unreadable: ${file.status}`);
  return { data: await file.json(), etag: meta.etag };
}

async function handle(request) {
  if (request.method === "GET") {
    const code = new URL(request.url).searchParams.get("code");
    return validCode(code) ? json(await read(code)) : json({ error: "missing code" }, 400);
  }
  if (request.method !== "POST") return json({ error: "method not allowed" }, 405);

  const { code, data, etag } = (await request.json().catch(() => null)) || {};
  if (!validCode(code) || !data?.words) return json({ error: "missing code or progress" }, 400);
  // apps still open from before versions existed send no etag: they must not overwrite anything
  if (etag === undefined) return json({ error: "reload the app" }, 409);
  try {
    const saved = await put(pathOf(code), JSON.stringify(data), {
      access: "public", contentType: "application/json", addRandomSuffix: false, cacheControlMaxAge: 60,
      ...(etag ? { allowOverwrite: true, ifMatch: etag } : { allowOverwrite: false }),
    });
    return json({ etag: saved.etag });
  } catch (e) {
    const now = await read(code);
    if (e instanceof BlobPreconditionFailedError || now.etag !== etag) return json(now, 409);
    throw e;
  }
}

// Vercel needs this exact shape: a plain default function gets Node's (req, res) instead and crashes
export default {
  fetch: (request) => handle(request).catch((e) => { console.error(e); return json({ error: String(e?.message || e) }, 500); }),
};
