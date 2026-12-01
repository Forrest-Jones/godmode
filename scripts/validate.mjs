// Schema + integrity checks for data.js. Runs in CI on every push.
import { readFileSync } from "node:fs";
import vm from "node:vm";
const ctx = { window: {} };
vm.runInNewContext(readFileSync(new URL("../data.js", import.meta.url), "utf8"), ctx);
const D = ctx.window.GODMODE_DATA;
const errs = [];
const ids = new Set();
const uniq = (id, where) => { if (ids.has(id)) errs.push(`duplicate id ${id} (${where})`); ids.add(id); };
if (D.stages.length !== 10) errs.push(`expected 10 stages, got ${D.stages.length}`);
D.stages.forEach((s, i) => {
  if (s.n !== i + 1) errs.push(`stage ${s.id} numbered ${s.n}, expected ${i + 1}`);
  uniq(s.id, "stage");
  if (s.skills.length < 4) errs.push(`${s.id}: needs >= 4 skills`);
  if (s.labs.length < 5) errs.push(`${s.id}: needs >= 5 free labs`);
  if (!s.certs.length) errs.push(`${s.id}: needs a cert entry (or an honest "none")`);
  s.skills.forEach((x) => uniq(x.id, s.id));
  s.labs.forEach((x) => { uniq(x.id, s.id); if (!/^https?:\/\//.test(x.url)) errs.push(`${x.id}: bad url`); if (!x.free) errs.push(`${x.id}: missing free-tier label`); });
  s.certs.forEach((c) => { if (!c.cost) errs.push(`${s.id}: cert ${c.t} missing cost`); });
  uniq(s.project.id, s.id);
});
for (const [k, r] of Object.entries(D.roles)) for (const s of D.stages) if (typeof r.target[s.id] !== "number") errs.push(`role ${k} missing target for ${s.id}`);
for (const [k, p] of Object.entries(D.presets)) {
  p.skills.forEach((id) => { if (!ids.has(id)) errs.push(`preset ${k}: unknown skill ${id}`); });
  p.projects.forEach((id) => { if (!ids.has(id)) errs.push(`preset ${k}: unknown project ${id}`); });
  p.evidence.forEach((e) => { if (!D.stages.some((s) => s.id === e.stage)) errs.push(`preset ${k}: evidence stage ${e.stage}`); });
  const pii = JSON.stringify(p).match(/@[a-z0-9-]+\.[a-z]{2,}|\+?\d[\d\s().-]{8,}\d/gi);
  if (pii) errs.push(`preset ${k}: looks like PII (${pii.join(", ")})`);
}
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
console.log(`data.js ok: ${D.stages.length} stages, ${D.stages.reduce((a, s) => a + s.labs.length, 0)} labs, ${Object.keys(D.roles).length} roles`);
