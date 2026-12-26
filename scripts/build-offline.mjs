// Builds offline/index.html: the whole documentation in one file that opens without a server.
// Run it with: npm run build:offline
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const { version } = JSON.parse(read("package.json"));

const prerequisites = read("src/pages/docs/Prerequisites.tsx")
  .split("prerequisitesContent = `")[1]
  .split("\n`;")[0]
  .replaceAll("\\`", "`")
  .replaceAll("\\${", "${");

const license = `# Licenses

The Regular and Extended licenses include the same mobile app, web panels, backend source code, product features, setup documentation and support.

Choose a license based on the permitted use of your end product. Read the [official Envato license terms](https://codecanyon.net/licenses/standard).`;

const groups = [
  ["Getting started", [["introduction", "intro"], ["prerequisites", prerequisites], ["installation", "installation"]]],
  ["Applications", [["backend", "README_BACKEND"], ["admin-panel", "README_FRONTEND"], ["mobile-app", "mobile-app"]]],
  ["Reference", [["features", "features"], ["changelog", "changelog"], ["faqs", "faqs"], ["license", license]]],
  ["Help", [["support", "support"], ["contact", "contact"], ["rating", "rating"]]],
];

const text = (node) =>
  typeof node === "string" ? node
  : Array.isArray(node) ? node.map(text).join("")
  : node?.props ? text(node.props.children) : "";
const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function section(id, source) {
  const markdown = source.includes("\n") ? source : read(`src/data/${source}.md`);
  const used = new Set();
  const headings = [];
  let title = "";
  const heading = (level) => ({ children }) => {
    const label = text(children);
    if (level === 1) {
      title = label;
      return h("h2", null, children);
    }
    let anchor = `${id}-${slug(label)}`;
    while (used.has(anchor)) anchor += "-x";
    used.add(anchor);
    if (level === 2) headings.push([anchor, label]);
    return h(`h${level + 1}`, { id: anchor }, children);
  };
  const components = {
    h1: heading(1), h2: heading(2), h3: heading(3), h4: heading(4),
    table: ({ children }) => h("div", { className: "table" }, h("table", null, children)),
    a: ({ href = "", children }) => {
      const local = href.match(/^\/docs\/([\w-]+)(?:#(.*))?$/);
      const target = local ? `#${local[1]}${local[2] ? `-${local[2]}` : ""}`
        : href.startsWith("#") ? `#${id}-${href.slice(1)}` : href;
      return h("a", { href: target }, children);
    },
    img: ({ src = "", alt }) => {
      const file = src.replace(/^\//, "");
      const data = readFileSync(new URL(`../public/${file}`, import.meta.url)).toString("base64");
      return h("img", { alt, src: `data:image/${file.split(".").pop()};base64,${data}` });
    },
  };
  const body = renderToStaticMarkup(
    h(ReactMarkdown, { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeRaw], components }, markdown),
  );
  return { id, title, headings, body };
}

const built = groups.map(([name, items]) => [name, items.map(([id, source]) => section(id, source))]);
const escape = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const nav = built.map(([name, items]) =>
  `<h3>${name}</h3><ul>${items.map((s) => `<li><a href="#${s.id}">${escape(s.title)}</a></li>`).join("")}</ul>`).join("");
const main = built.flatMap(([, items]) => items).map((s) =>
  `<section id="${s.id}">${s.headings.length > 3
    ? s.body.replace("</h2>", `</h2><details><summary>On this page</summary><ul>${s.headings.map(([a, l]) => `<li><a href="#${a}">${escape(l)}</a></li>`).join("")}</ul></details>`)
    : s.body}</section>`).join("\n");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>NovelNest ${version} documentation</title>
<style>${read("scripts/offline.css")}</style>
</head>
<body>
<header><div><strong>NovelNest</strong><span>Documentation, version ${version}</span></div></header>
<div class="layout"><nav aria-label="Contents">${nav}</nav><main>
${main}
</main></div>
</body>
</html>
`;

// Every internal link must point at something that exists.
const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
const broken = [...html.matchAll(/href="#([^"]*)"/g)].map((m) => m[1]).filter((id) => !ids.has(id));
if (broken.length) throw new Error(`Broken links: ${[...new Set(broken)].join(", ")}`);

mkdirSync(new URL("../offline/", import.meta.url), { recursive: true });
writeFileSync(new URL("../offline/index.html", import.meta.url), html);
console.log(`offline/index.html: ${Math.round(html.length / 1024)} KB`);
