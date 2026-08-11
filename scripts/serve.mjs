// Dev/preview server: renders README.md live on every request (no build needed).
// Binds to 0.0.0.0 so Freebuff's preview proxy can reach it.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { renderPage } from "./template.mjs";

const PORT = Number(process.env.PORT || 3000);
const HOST = "0.0.0.0";
const readmeUrl = new URL("../README.md", import.meta.url);

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);

  if (url.pathname !== "/") {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }

  try {
    const markdown = await readFile(readmeUrl, "utf8");
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(renderPage(markdown));
  } catch (error) {
    res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    res.end(`Could not read README.md: ${error.message}`);
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Preview ready at http://${HOST}:${PORT}`);
});
