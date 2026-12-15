// Renders the README markdown into a styled GitHub-dark HTML page.
// Markdown is embedded as JSON and parsed client-side with marked (CDN),
// so the page needs no build-time dependencies.

export function renderPage(markdown) {
  // Escape "<" so the JSON can never terminate the surrounding <script> tag.
  const safeJson = JSON.stringify(markdown).replace(/</g, "\\u003c");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>hamzariazshaikh — GitHub profile README</title>
  <style>
    :root {
      --bg: #0d1117;
      --bg-elev: #161b22;
      --border: #30363d;
      --text: #e6edf3;
      --muted: #8b949e;
      --accent: #58a6ff;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif;
      line-height: 1.6;
    }
    .topbar {
      border-bottom: 1px solid var(--border);
      background: var(--bg-elev);
      padding: 14px 24px;
      display: flex;
      align-items: baseline;
      gap: 12px;
      flex-wrap: wrap;
    }
    .topbar .repo {
      font-weight: 600;
      font-size: 15px;
      color: var(--accent);
      text-decoration: none;
    }
    .topbar .note {
      font-size: 13px;
      color: var(--muted);
    }
    main {
      max-width: 920px;
      margin: 0 auto;
      padding: 24px 24px 64px;
    }
    .markdown-body h1 { font-size: 1.7rem; }
    .markdown-body h2 { font-size: 1.35rem; padding-bottom: 6px; border-bottom: 1px solid var(--border); }
    .markdown-body h1, .markdown-body h2, .markdown-body h3, .markdown-body h4 {
      line-height: 1.3;
      margin-top: 28px;
      margin-bottom: 14px;
      font-weight: 600;
    }
    .markdown-body a { color: var(--accent); text-decoration: none; }
    .markdown-body a:hover { text-decoration: underline; }
    .markdown-body img { max-width: 100%; height: auto; vertical-align: middle; }
    .markdown-body p { margin: 12px 0; }
    .markdown-body ul, .markdown-body ol { padding-left: 26px; margin: 12px 0; }
    .markdown-body li { margin: 4px 0; }
    .markdown-body pre {
      background: var(--bg-elev);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 14px 16px;
      overflow-x: auto;
    }
    .markdown-body code {
      font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;
      font-size: 0.9em;
      background: rgba(110, 118, 129, 0.2);
      border-radius: 6px;
      padding: 2px 5px;
    }
    .markdown-body pre code { background: none; padding: 0; }
    .markdown-body blockquote {
      margin: 12px 0;
      padding: 0 14px;
      color: var(--muted);
      border-left: 4px solid var(--border);
    }
    .markdown-body hr {
      border: 0;
      border-top: 1px solid var(--border);
      margin: 28px 0;
    }
    .markdown-body table {
      border-collapse: collapse;
      margin: 12px 0;
    }
    .markdown-body th, .markdown-body td {
      border: 1px solid var(--border);
      padding: 6px 12px;
    }
    .markdown-body th { background: var(--bg-elev); }
  </style>
</head>
<body>
  <div class="topbar">
    <a class="repo" href="https://github.com/hamzariazshaikhh/hamzariazshaikh">hamzariazshaikh/hamzariazshaikh</a>
    <span class="note">GitHub profile README — rendered preview</span>
  </div>
  <main>
    <article class="markdown-body" id="content"></article>
  </main>
  <script src="https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js"></script>
  <script>
    var RAW_README = ${safeJson};
    document.getElementById("content").innerHTML = marked.parse(RAW_README, { gfm: true, breaks: true });
  </script>
</body>
</html>
`;
}
