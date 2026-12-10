// Zero-dependency static preview server for the SlideLink site.
// Usage: node serve.mjs [port]
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("./public/", import.meta.url));
const PORT = Number(process.argv[2] || process.env.PORT || 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json",
};

async function resolveFile(pathname) {
  const clean = decodeURIComponent(pathname.split("?")[0]);
  const target = normalize(join(ROOT, clean));
  if (!target.startsWith(normalize(ROOT))) return null;

  const candidates = [target];
  if (clean.endsWith("/")) candidates.push(join(target, "index.html"));
  else candidates.push(`${target}.html`, join(target, "index.html"));

  for (const candidate of candidates) {
    try {
      const info = await stat(candidate);
      if (info.isFile()) return candidate;
    } catch {
      /* try next */
    }
  }
  return null;
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  let file = await resolveFile(url.pathname);

  if (!file) {
    const notFound = await resolveFile("/404.html");
    res.writeHead(404, { "Content-Type": MIME[".html"] });
    res.end(notFound ? await readFile(notFound) : "Not found");
    return;
  }

  const body = await readFile(file);
  const type = MIME[extname(file).toLowerCase()] || "application/octet-stream";
  res.writeHead(200, {
    "Content-Type": type,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(req.method === "HEAD" ? undefined : body);
});

server.listen(PORT, () => {
  console.log(`SlideLink site preview: http://localhost:${PORT}`);
});
