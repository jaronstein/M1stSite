// Routing test for worker.js: `node scripts/test-worker.mjs`.
// Loads worker.js with src/_redirects inlined (Node has no Text-module loader),
// a fake ASSETS binding and a fake origin fetch, then checks every host/path case
// the two-host setup depends on. Exits 1 on any failure.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const redirects = readFileSync(join(root, "src/_redirects"), "utf8");
const src = readFileSync(join(root, "worker.js"), "utf8").replace(
  /^import redirectsText from "\.\/src\/_redirects";$/m,
  `const redirectsText = ${JSON.stringify(redirects)};`
);
if (!src.includes("const redirectsText")) throw new Error("worker.js import line changed; update this test");
const tmp = join(mkdtempSync(join(tmpdir(), "m1w-")), "worker.mjs");
writeFileSync(tmp, src);

let originCalls = 0;
let reports = [];
let reportFails = false;
globalThis.fetch = async (req, init) => {
  if (req === "https://analytics.ahrefs.com/api/cf_worker") {
    reports.push(JSON.parse(init.body));
    if (reportFails) throw new Error("down");
    return new Response("ok");
  }
  originCalls++;
  return new Response("origin:" + new URL(req.url).pathname, { status: 200 });
};
const { default: worker } = await import(pathToFileURL(tmp).href);
const ASSETS = { fetch: async (req) => {
  const path = new URL(req.url).pathname;
  return path.includes("missing") ? new Response("nope", { status: 404 }) : new Response("asset:" + path, { status: 200 });
} };

async function run(url, { method = "GET", flag = "1", headers = {}, key } = {}) {
  const waits = [];
  const res = await worker.fetch(
    new Request(url, { method, headers, redirect: "manual" }),
    { ASSETS, MOVE_REDIRECTS: flag, AHREFS_BOT_KEY: key },
    { waitUntil: (p) => waits.push(p) }
  );
  await Promise.all(waits);
  return { status: res.status, location: res.headers.get("Location"), body: res.status === 301 ? "" : await res.text() };
}

const cases = [
  // mobile1st.com, redirects ON
  ["https://mobile1st.com/news/the-message-match-gap/?utm_source=t", {}, { status: 301, location: "https://throughlinecr.ai/news/the-message-match-gap/?utm_source=t" }],
  ["https://mobile1st.com/news/b2b-segmentation-f8lc4/", {}, { status: 301, location: "https://throughlinecr.ai/news/most-valuable-customers/" }],
  ["https://mobile1st.com/news", {}, { status: 301, location: "https://throughlinecr.ai/news" }],
  ["https://mobile1st.com/podcast/some-episode/", {}, { status: 301, location: "https://throughlinecr.ai/podcast/some-episode/" }],
  ["https://mobile1st.com/pdp-audit/", {}, { status: 301, location: "https://throughlinecr.ai/pdp-audit/" }],
  ["https://mobile1st.com/links/", {}, { status: 301, location: "https://throughlinecr.ai/links/" }],
  ["https://mobile1st.com/files/pdp-audit-prompt.md", {}, { status: 301, location: "https://throughlinecr.ai/files/pdp-audit-prompt.md" }],
  ["https://mobile1st.com/feed.xml", {}, { status: 301, location: "https://throughlinecr.ai/feed.xml" }],
  ["https://mobile1st.com/video-sitemap.xml", {}, { status: 301, location: "https://throughlinecr.ai/video-sitemap.xml" }],
  ["https://mobile1st.com/llms-full.txt", {}, { status: 301, location: "https://throughlinecr.ai/llms-full.txt" }],
  ["https://www.mobile1st.com/news/x/", {}, { status: 301, location: "https://throughlinecr.ai/news/x/" }],
  // mobile1st.com, pages from the old sites
  ["https://mobile1st.com/news/hierarchy-of-insights", {}, { status: 301, location: "https://throughlinecr.ai/news/the-hierarchy-of-e-commerce-insights/" }],
  ["https://mobile1st.com/news/b2b-segmentation-f8lc4", {}, { status: 301, location: "https://throughlinecr.ai/news/most-valuable-customers/" }],
  ["https://mobile1st.com/blog", {}, { status: 301, location: "https://throughlinecr.ai/news/" }],
  ["https://mobile1st.com/blog/page/10/", {}, { status: 301, location: "https://throughlinecr.ai/news/" }],
  ["https://mobile1st.com/8-tips-to-improve-your-mobile-optimization/?ref=x", {}, { status: 301, location: "https://throughlinecr.ai/academy/phone-buy-box-checklist?ref=x" }],
  ["https://mobile1st.com/user-research/", {}, { status: 301, location: "https://throughlinecr.ai/news/how-to-run-a-user-research-study/" }],
  ["https://mobile1st.com/podcast/about", {}, { status: 301, location: "https://throughlinecr.ai/podcast/" }],
  ["https://mobile1st.com/about-us", {}, { status: 301, location: "https://mobile1st.com/about/" }],
  ["https://mobile1st.com/products?a=1", {}, { status: 301, location: "https://mobile1st.com/?a=1#products" }],
  ["https://mobile1st.com/blog/", { flag: "0" }, { status: 200, body: "asset:/blog/" }],
  // mobile1st.com pages that stay
  ["https://mobile1st.com/", {}, { status: 200, body: "asset:/" }],
  ["https://mobile1st.com/about/", {}, { status: 200, body: "asset:/about/" }],
  ["https://mobile1st.com/quiz/", {}, { status: 200, body: "asset:/quiz/" }],
  ["https://mobile1st.com/newsletter", {}, { status: 200, body: "asset:/newsletter" }],
  ["https://mobile1st.com/img/logo.png", {}, { status: 200, body: "asset:/img/logo.png" }],
  ["https://mobile1st.com/sitemap.xml", {}, { status: 200, body: "asset:/sitemap.xml" }],
  ["https://mobile1st.com/llms.txt", {}, { status: 200, body: "asset:/llms.txt" }],
  ["https://mobile1st.com/news/x/", { method: "POST" }, { status: 200, body: "asset:/news/x/" }],
  ["https://mobile1st.com/api/quiz-lead", {}, { status: 405 }],
  // mobile1st.com, redirects OFF (phase A): moved paths still served here
  ["https://mobile1st.com/news/the-message-match-gap/", { flag: "0" }, { status: 200, body: "asset:/news/the-message-match-gap/" }],
  ["https://mobile1st.com/links/", { flag: "" }, { status: 200, body: "asset:/links/" }],
  // throughlinecr.ai: moved + static served from the build
  ["https://throughlinecr.ai/news/the-message-match-gap/", {}, { status: 200, body: "asset:/news/the-message-match-gap/" }],
  ["https://throughlinecr.ai/news/sitemap.xml", {}, { status: 200, body: "asset:/news/sitemap.xml" }],
  ["https://throughlinecr.ai/podcast/", {}, { status: 200, body: "asset:/podcast/" }],
  ["https://throughlinecr.ai/links/", {}, { status: 200, body: "asset:/links/" }],
  ["https://throughlinecr.ai/feed.xml", {}, { status: 200, body: "asset:/feed.xml" }],
  ["https://throughlinecr.ai/img/og-throughline.png", {}, { status: 200, body: "asset:/img/og-throughline.png" }],
  ["https://throughlinecr.ai/css/style.css", {}, { status: 200, body: "asset:/css/style.css" }],
  ["https://throughlinecr.ai/news/b2b-segmentation-f8lc4/?a=1", {}, { status: 301, location: "https://throughlinecr.ai/news/most-valuable-customers/?a=1" }],
  ["https://throughlinecr.ai/img/missing.png", {}, { status: 200, body: "origin:/img/missing.png" }],
  ["https://throughlinecr.ai/news/missing/", {}, { status: 404 }],
  ["https://throughlinecr.ai/podcast/subscribe", {}, { status: 301, location: "https://throughlinecr.ai/podcast/" }],
  // throughlinecr.ai: anything else goes to the app
  ["https://throughlinecr.ai/blog/", {}, { status: 200, body: "origin:/blog/" }],
  ["https://throughlinecr.ai/newsletter", {}, { status: 200, body: "origin:/newsletter" }],
  ["https://throughlinecr.ai/", {}, { status: 200, body: "origin:/" }],
  ["https://throughlinecr.ai/report", {}, { status: 200, body: "origin:/report" }],
  ["https://throughlinecr.ai/api/quiz-lead", { method: "POST" }, { status: 200, body: "origin:/api/quiz-lead" }],
  ["https://throughlinecr.ai/sitemap.xml", {}, { status: 200, body: "origin:/sitemap.xml" }],
];

let failed = 0;
for (const [url, opts, want] of cases) {
  const got = await run(url, opts);
  const ok = Object.entries(want).every(([k, v]) => got[k] === v);
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${opts.method || "GET"} ${url} flag=${"flag" in opts ? opts.flag : "1"} -> ${got.status} ${got.location || got.body}`);
}
// Crawler reporting: [url, options, address reported or null].
const GPT = { "user-agent": "Mozilla/5.0 (compatible; GPTBot/1.2)", referer: "https://throughlinecr.ai/report/secret" };
const crawlerCases = [
  ["https://throughlinecr.ai/news/personalization/?token=secret", { headers: GPT, key: "k" }, "https://throughlinecr.ai/news/personalization/"],
  ["https://throughlinecr.ai/podcast/subscribe?token=secret", { headers: GPT, key: "k" }, "https://throughlinecr.ai/podcast/subscribe"],
  ["https://throughlinecr.ai/news/personalization/", { headers: GPT }, null], // no key: off
  ["https://throughlinecr.ai/news/", { headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0) Chrome/140.0" }, key: "k" }, null],
  ["https://throughlinecr.ai/news/", { headers: { "user-agent": "Mozilla/5.0 (Linux; Android 11; CUBOT NOTE 20) Chrome/98.0" }, key: "k" }, null],
  ["https://throughlinecr.ai/css/style.css", { headers: GPT, key: "k" }, null],
  ["https://throughlinecr.ai/newsletter", { headers: GPT, key: "k" }, null],
  ["https://mobile1st.com/", { headers: GPT, key: "k" }, null],
];
for (const [url, opts, want] of crawlerCases) {
  reports = [];
  await run(url, opts);
  const sent = reports[0];
  const ok = reports.length === (want ? 1 : 0) && (!want || (sent.u === want && sent.k === "k" && !JSON.stringify(sent).includes("secret")));
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} crawler ${url} -> ${sent ? JSON.stringify(sent) : "not sent"}`);
}
const quiet = console.error;
console.error = () => {};
reportFails = true;
const kept = await run("https://throughlinecr.ai/news/personalization/", { headers: GPT, key: "k" });
console.error = quiet;
if (kept.status !== 200 || kept.body !== "asset:/news/personalization/") { console.log("FAIL a failed report changed the page"); failed++; }

if (originCalls === 0) { console.log("FAIL origin was never called"); failed++; }
const total = cases.length + crawlerCases.length + 2;
console.log(`${total - failed}/${total} passed`);
process.exit(failed ? 1 : 0);
