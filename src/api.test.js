// api/progress.js against a small stand-in for Vercel Blob. (It lives here because Vercel turns every file in api/ into a function.)
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { Agent, setGlobalDispatcher } from "undici"; // comes with @vercel/blob

test("the save function works on a private store: it reads, creates, updates, and refuses to overwrite a newer copy", async () => {
  const files = {}; let v = 0;
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, "http://x"), send = (status, body) => { res.writeHead(status, { "content-type": "application/json" }); res.end(JSON.stringify(body)); };
    if (url.pathname.startsWith("/progress/")) { // the stored file itself: private, and only cache=0 is sure to be the latest
      if (!req.headers.authorization) return send(403, {});
      return send(200, url.searchParams.get("cache") === "0" ? files[url.pathname.slice(1)].data : { stale: true });
    }
    const path = url.searchParams.get("pathname") || url.searchParams.get("url"), file = files[path];
    const info = () => ({ url: `https://test.private.blob.vercel-storage.com/${path}`, pathname: path, etag: files[path].etag, uploadedAt: new Date(), size: 1 });
    if (req.method === "GET") return file ? send(200, info()) : send(404, { error: { code: "not_found" } });
    if (req.headers["x-vercel-blob-access"] !== "private") return send(400, { error: { code: "bad_request", message: "Cannot use public access on a private store" } });
    let body = ""; for await (const part of req) body += part;
    if (req.headers["x-if-match"] && req.headers["x-if-match"] !== file?.etag) return send(412, { error: { code: "precondition_failed" } });
    if (file && req.headers["x-allow-overwrite"] !== "1") return send(400, { error: { code: "bad_request", message: "This blob already exists" } });
    files[path] = { data: JSON.parse(body), etag: `"e${++v}"` }; send(200, info());
  });
  await new Promise((r) => server.listen(0, r));
  Object.assign(process.env, { VERCEL_BLOB_API_URL: `http://localhost:${server.address().port}`, BLOB_READ_WRITE_TOKEN: "vercel_blob_rw_test_secret", VERCEL_BLOB_RETRIES: "0" });
  // files are read from Vercel's own address: send those to the stand-in too
  setGlobalDispatcher(new Agent().compose((dispatch) => (opts, handler) => dispatch(/\.private\.blob\.vercel-storage\.com$/.test(opts.origin) ? { ...opts, origin: process.env.VERCEL_BLOB_API_URL } : opts, handler)));
  const { default: api } = await import("../api/progress.js");
  const call = async (body, query = "?code=TEST1") => { const r = await api.fetch(new Request(`https://x.test/api/progress${body ? "" : query}`, body && { method: "POST", body: JSON.stringify({ code: "TEST1", ...body }) })); return [r.status, await r.json()]; };
  const at = (n) => ({ words: {}, totalStars: n });
  try {
    assert.deepEqual(await call(), [200, { data: null, etag: null }]);
    const [, first] = await call({ data: at(1), etag: null });
    assert.deepEqual(await call(), [200, { data: at(1), etag: first.etag }]);
    const [, second] = await call({ data: at(2), etag: first.etag });
    assert.deepEqual(await call({ data: at(3), etag: first.etag }), [409, { data: at(2), etag: second.etag }]);
    assert.deepEqual(await call({ data: at(3), etag: null }), [409, { data: at(2), etag: second.etag }]);
    assert.equal((await call({ data: at(3) }))[0], 409);
    assert.equal((await call({ data: null, etag: second.etag }))[0], 400);
    assert.equal((await call(null, ""))[0], 400);
    assert.deepEqual(files["progress/TEST1.json"].data, at(2));
  } finally { server.close(); server.closeAllConnections(); }
});
