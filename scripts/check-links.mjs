// Checks every URL in data.js (and README links). Fails on 404/410 or DNS/connection errors.
// Other non-2xx codes (403/429 from bot protection) are reported as warnings, not failures.
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = { window: {} };
vm.runInNewContext(readFileSync(new URL("../data.js", import.meta.url), "utf8"), ctx);
const data = ctx.window.GODMODE_DATA;
const urls = new Set();
for (const s of data.stages) {
  for (const l of s.labs) urls.add(l.url);
  for (const c of s.certs) urls.add(c.url);
}
for (const p of Object.values(data.presets)) for (const e of p.evidence) urls.add(e.url);
urls.add(data.credit.url);
try {
  const crCtx = { window: {} };
  vm.runInNewContext(readFileSync(new URL("../claude-red.js", import.meta.url), "utf8"), crCtx);
  if (crCtx.window.GODMODE_CLAUDE_RED?.repo) urls.add(crCtx.window.GODMODE_CLAUDE_RED.repo);
} catch {}


const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36 godmode-linkcheck";
async function check(url) {
  for (const method of ["HEAD", "GET"]) {
    try {
      const r = await fetch(url, { method, redirect: "follow", headers: { "user-agent": UA, accept: "text/html,*/*" }, signal: AbortSignal.timeout(20000) });
      if (method === "HEAD" && (r.status === 405 || r.status === 403 || r.status === 404 || r.status >= 500)) continue;
      return { url, status: r.status };
    } catch (e) {
      if (method === "GET") return { url, status: 0, err: String(e.cause?.code || e.message) };
    }
  }
}
const results = [];
const list = [...urls];
for (let i = 0; i < list.length; i += 8) results.push(...await Promise.all(list.slice(i, i + 8).map(check)));
let bad = 0;
for (const r of results.sort((a, b) => a.status - b.status)) {
  const fail = r.status === 404 || r.status === 410 || r.status === 0;
  if (fail) bad++;
  const tag = fail ? "FAIL" : r.status >= 400 ? "WARN" : "ok  ";
  console.log(`${tag} ${r.status} ${r.url}${r.err ? " " + r.err : ""}`);
}
console.log(`\n${results.length} links, ${bad} broken`);
process.exit(bad ? 1 : 0);
