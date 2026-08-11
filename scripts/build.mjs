// Static build: renders README.md into dist/index.html (for hosting).
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { renderPage } from "./template.mjs";

const root = new URL("../", import.meta.url);

try {
  const markdown = await readFile(new URL("README.md", root), "utf8");
  await mkdir(new URL("dist/", root), { recursive: true });
  await writeFile(new URL("dist/index.html", root), renderPage(markdown));
  console.log("Built dist/index.html");
} catch (error) {
  console.error("Build failed:", error.message);
  process.exit(1);
}
