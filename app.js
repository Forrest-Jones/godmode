/* GODMODE app. Vanilla JS, no build step, no tracking. All state lives in localStorage. */
(() => {
  "use strict";
  const D = window.GODMODE_DATA;
  const CR = window.GODMODE_CLAUDE_RED || { categories: [], skill_count: 0, authors: "", repo: "", license: "", version: "" };
  const BANNER = `<div class="banner" role="note"><b>Lab-only scope.</b> These skills describe offensive methodology for Claude agents. Use them <b>only</b> against systems you own, VMs you control, or sanctioned legal-practice platforms (HackTheBox, TryHackMe, pwn.college, PortSwigger Web Security Academy, VulnHub, self-hosted DVWA/Juice Shop/GOAD). Never against third parties, production, or anyone who did not authorize the test. Unauthorized access is a crime.</div>`;
  const KEY = "godmode.v1";
  const W = { skills: 0.5, labs: 0.3, project: 0.2 };
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = (u) => { try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ""; } catch { return ""; } };
  const stageById = Object.fromEntries(D.stages.map((s) => [s.id, s]));

  const blank = () => ({ schema: 1, profile: { name: "", headline: "", github: "", targetRole: "ai-sec", stack: [] }, skills: {}, labs: {}, certs: {}, projects: {}, evidence: [], notes: {}, updated: null });
  let S = load();

  function load() {
    try { const v = JSON.parse(localStorage.getItem(KEY)); return v && v.schema === 1 ? { ...blank(), ...v } : blank(); } catch { return blank(); }
  }
  function save() { S.updated = new Date().toISOString(); localStorage.setItem(KEY, JSON.stringify(S)); }
  function toast(msg) { const t = $("#toast") || Object.assign(document.body.appendChild(document.createElement("div")), { id: "toast", className: "toast" }); t.textContent = msg; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 2200); }

  /* ---------- scoring ---------- */
  function stageScore(s) {
    const sk = s.skills.filter((x) => S.skills[x.id]).length / s.skills.length;
    const lb = s.labs.filter((x) => S.labs[x.id]).length / s.labs.length;
    const pj = S.projects[s.project.id] ? 1 : 0;
    return Math.round(100 * (W.skills * sk + W.labs * lb + W.project * pj));
  }
  const scores = () => Object.fromEntries(D.stages.map((s) => [s.id, stageScore(s)]));
  const role = () => D.roles[S.profile.targetRole] || D.roles["ai-sec"];
  function gaps() {
    const sc = scores(), tg = role().target;
    return D.stages.map((s) => ({ s, cur: sc[s.id], tgt: tg[s.id], gap: Math.max(0, tg[s.id] - sc[s.id]) })).sort((a, b) => b.gap - a.gap || b.tgt - a.tgt);
  }
  function readiness() {
    const g = gaps(); const need = g.reduce((a, x) => a + x.tgt, 0); const have = g.reduce((a, x) => a + Math.min(x.cur, x.tgt), 0);
    return Math.round((100 * have) / need);
  }


  function crForStage(stageId) {
    return (CR.categories || []).filter((c) => c.stage === stageId);
  }

  /* ---------- radar (pure SVG) ---------- */
  function radar(sc, tg, size = 380) {
    const n = D.stages.length, c = size / 2, R = c - 58;
    const pt = (i, v) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; return [c + Math.cos(a) * R * (v / 100), c + Math.sin(a) * R * (v / 100)]; };
    const poly = (vals) => vals.map((v, i) => pt(i, v).map((x) => x.toFixed(1)).join(",")).join(" ");
    let g = "";
    for (const lvl of [25, 50, 75, 100]) g += `<polygon class="ax" fill="none" points="${poly(Array(n).fill(lvl))}"/>`;
    D.stages.forEach((s, i) => {
      const [x, y] = pt(i, 100), [lx, ly] = pt(i, 122);
      g += `<line class="ax" x1="${c}" y1="${c}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`;
      g += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle">${s.n}. ${esc(s.short)}</text>`;
    });
    if (tg) g += `<polygon class="tgt" points="${poly(D.stages.map((s) => tg[s.id]))}"/>`;
    g += `<polygon class="cur" points="${poly(D.stages.map((s) => Math.max(2, sc[s.id])))}"/>`;
    return `<svg class="radar" viewBox="0 0 ${size} ${size}" width="100%" role="img" aria-label="Skills radar across 10 stages">${g}</svg>`;
  }

  /* ---------- views ---------- */
  function dashboard() {
    const sc = scores(), r = role(), g = gaps();
    const done = Object.values(S.labs).filter(Boolean).length, total = D.stages.reduce((a, s) => a + s.labs.length, 0);
    const name = S.profile.name ? esc(S.profile.name) + ": " : "";
    return `
      <section class="grid g2">
        <div>
          <div class="num">10 STAGES · FREE LABS · PROOF, NOT VIBES</div>
          <h1>${name}<span class="g">God mode</span> for a cyber security career</h1>
          <p class="mut">From Linux and networking through web hacking, Active Directory, SIEM and threat hunting, cloud and Kubernetes, AI/LLM red teaming and post-quantum cryptography, to job-ready. Every stage has free hands-on labs, honest cert costs and one proof-of-skill project. Check items off, watch the radar fill, and export an evidence portfolio a hiring manager can click through.</p>
          <div class="kpis">
            <div class="kpi"><span class="mut">Role readiness</span><b>${readiness()}%</b></div>
            <div class="kpi"><span class="mut">Labs done</span><b>${done}/${total}</b></div>
            <div class="kpi"><span class="mut">Evidence items</span><b>${S.evidence.length}</b></div>
          </div>
          <label class="mut" for="role">Target role</label>
          <select id="role">${Object.entries(D.roles).map(([k, v]) => `<option value="${k}" ${k === S.profile.targetRole ? "selected" : ""}>${esc(v.name)}</option>`).join("")}</select>
          <div class="row" style="margin-top:.8rem">
            ${S.profile.name ? "" : `<button class="btn p" id="loadPreset">Load Forrest Jones preset</button>`}
            <a class="btn" href="#/plan">See 30/60/90 plan</a><a class="btn" href="#/library">Skill Library</a><a class="btn" href="#/portfolio">Open portfolio</a>
          </div>
        </div>
        <div class="card">
          ${radar(sc, r.target)}
          <div class="legend"><span><i style="background:var(--cy)"></i>Your proven level</span><span><i style="background:var(--am)"></i>${esc(r.name)} target</span></div>
        </div>
      </section>
      <h2>Biggest gaps for ${esc(r.name)}</h2>
      <div class="card">${g.slice(0, 10).map((x) => `
        <div class="gap"><a href="#/stage/${x.s.id}">${x.s.n}. ${esc(x.s.short)}</a>
          <div class="bar t"><i style="width:${x.cur}%"></i><span class="tg" style="left:${x.tgt}%"></span></div>
          <span class="${x.gap ? "" : "mut"}">${x.gap ? "-" + x.gap : "✓"}</span></div>`).join("")}
        <p class="mut" style="margin:.5rem 0 0;font-size:.82rem">Score per stage = 50% skills you can prove + 30% labs completed + 20% proof project shipped. Amber tick = target for the selected role.</p>
      </div>
      <h2>The 10 stages</h2>
      <section class="grid g3">${D.stages.map((s) => `
        <a class="card stage" href="#/stage/${s.id}">
          <span class="num">STAGE ${String(s.n).padStart(2, "0")}</span><h3>${esc(s.name)}</h3>
          <span class="mut" style="font-size:.86rem">${s.labs.length} free labs · ${s.skills.length} skills · 1 project</span>
          <div class="bar"><i style="width:${sc[s.id]}%"></i></div><span class="mut" style="font-size:.8rem">${sc[s.id]}% complete</span>
        </a>`).join("")}</section>`;
  }

  function stageView(id) {
    const s = stageById[id]; if (!s) return notFound();
    const i = D.stages.indexOf(s), prev = D.stages[i - 1], next = D.stages[i + 1];
    const ev = S.evidence.map((e, k) => ({ ...e, k })).filter((e) => e.stage === s.id);
    return `
      <div class="num">STAGE ${String(s.n).padStart(2, "0")} OF 10 · ${stageScore(s)}% COMPLETE</div>
      <h1>${esc(s.name)}</h1><p class="mut">${esc(s.why)}</p>
      <div class="grid g2">
        <div class="card"><h3>Skills you can prove</h3><ul class="chk">${s.skills.map((x) => item("skills", x.id, esc(x.t))).join("")}</ul></div>
        <div class="card"><h3>Free hands-on labs</h3><ul class="chk">${s.labs.map((x) => item("labs", x.id, `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.t)}</a><span class="tag f">${esc(x.free)}</span>`)).join("")}</ul></div>
      </div>
      <div class="grid g2" style="margin-top:1rem">
        <div class="card"><h3>Certifications (honest costs)</h3><ul class="chk">${s.certs.map((c, k) => item("certs", s.id + ":" + k, `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.t)}</a><span class="tag c">${esc(c.cost)}</span><div class="mut" style="font-size:.85rem">${esc(c.note)}</div>`)).join("")}</ul>
          <p class="mut" style="font-size:.8rem">Checking a cert marks it earned. Prices checked ${esc(D.checked)}; vendors change them.</p></div>
        <div class="card"><h3>Proof-of-skill project</h3><ul class="chk">${item("projects", s.project.id, `<b>${esc(s.project.t)}</b><div class="mut">${esc(s.project.d)}</div>`)}</ul></div>
      </div>
      <div class="grid g2" style="margin-top:1rem">
        <div class="card"><h3>Evidence for this stage</h3>
          ${ev.length ? ev.map((e) => `<div class="ev"><a href="${esc(safeUrl(e.url))}" target="_blank" rel="noopener">${esc(e.t)}</a> <button class="btn noprint" data-delev="${e.k}" style="padding:.1rem .5rem;font-size:.75rem">remove</button></div>`).join("") : `<p class="mut">No evidence yet. Add a repo, write-up, badge or report link.</p>`}
          <form id="evform" class="grid" style="gap:.5rem;margin-top:.6rem">
            <input type="text" name="t" placeholder="What it proves (e.g. Juice Shop pentest report)" required maxlength="200">
            <input type="url" name="url" placeholder="https://..." required>
            <button class="btn" type="submit">Add evidence</button>
          </form></div>
        <div class="card"><h3>Notes</h3><textarea id="notes" placeholder="Commands, flags, lessons, interview stories...">${esc(S.notes[s.id] || "")}</textarea></div>
      </div>
      ${(() => {
        const cats = crForStage(s.id);
        if (!cats.length) return "";
        const n = cats.reduce((a, c) => a + c.skills.length, 0);
        return `<div class="card" style="margin-top:1rem"><h3>Offensive Security Skill Library · ${n} skills mapped here</h3>
          ${BANNER}
          <p class="mut" style="font-size:.85rem">From <a href="${esc(CR.repo)}" target="_blank" rel="noopener">claude-red</a> (MIT, ${esc(CR.authors)}). Open a category, then open the matching <code>SKILL.md</code> in your own Claude skills directory for authorized lab practice. <a href="#/library">Browse the full library →</a></p>
          ${cats.map((c) => `<details class="cat"><summary>${esc(c.label)} <span class="tag">${c.skills.length}</span></summary>
            ${c.skills.map((sk) => `<div class="skill"><div class="nm">${esc(sk.name)}</div><div class="mut">${esc(sk.description)}</div></div>`).join("")}
          </details>`).join("")}</div>`;
      })()}
      <div class="row" style="margin-top:1rem;justify-content:space-between">
        ${prev ? `<a class="btn" href="#/stage/${prev.id}">← ${esc(prev.name)}</a>` : "<span></span>"}
        ${next ? `<a class="btn" href="#/stage/${next.id}">${esc(next.name)} →</a>` : `<a class="btn p" href="#/portfolio">Build portfolio →</a>`}
      </div>`;
  }
  function item(kind, id, html) { return `<li><input type="checkbox" data-kind="${kind}" data-id="${esc(id)}" ${S[kind][id] ? "checked" : ""} aria-label="mark done"><div>${html}</div></li>`; }

  /* Auto plan: biggest gaps first, free resources only, three 30-day sprints. */
  function planView() {
    const g = gaps().filter((x) => x.gap > 0), r = role();
    const pick = (x, n) => x.s.labs.filter((l) => !S.labs[l.id]).slice(0, n);
    const sprint1 = g.slice(0, 3), sprint2 = g.slice(0, 3), sprint3 = g.slice(3, 6);
    const li = (x, n) => pick(x, n).map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.t)}</a> <span class="mut">(${esc(x.s.short)})</span></li>`).join("");
    return `
      <h1>Your fastest <span class="g">30 / 60 / 90</span></h1>
      <p class="mut">Generated from your current radar against the <b>${esc(r.name)}</b> target. Free resources only. Change the target role on the dashboard and this plan rebuilds.</p>
      ${g.length === 0 ? `<div class="card"><h3>No gaps for this role.</h3><p>Ship write-ups and apply. Stage 10 is your checklist.</p></div>` : `
      <section class="grid g3 plan">
        <div class="card"><h3>Days 1-30: close the biggest gaps</h3><ol>${sprint1.map((x) => li(x, 3)).join("")}
          ${S.certs["net:0"] ? "" : `<li>Start Security+ prep with the free <a href="https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/" target="_blank" rel="noopener">Professor Messer course</a> (HR filter for most roles)</li>`}</ol></div>
        <div class="card"><h3>Days 31-60: ship proof</h3><ol>${sprint2.filter((x) => !S.projects[x.s.project.id]).map((x) => `<li><b>${esc(x.s.project.t)}</b>: ${esc(x.s.project.d)}</li>`).join("") || "<li>All gap projects shipped. Write them up.</li>"}</ol></div>
        <div class="card"><h3>Days 61-90: widen + get hired</h3><ol>${sprint3.map((x) => li(x, 2)).join("")}
          <li>Publish 3 write-ups and your <a href="#/portfolio">evidence portfolio</a></li>
          <li>One disclosed finding via <a href="https://huntr.com/" target="_blank" rel="noopener">huntr</a>, <a href="https://0din.ai/" target="_blank" rel="noopener">0DIN</a> or a HackerOne VDP</li>
          <li>Apply to 10 roles/week with the portfolio link in the resume header</li></ol></div>
      </section>`}`;
  }

  function portfolioData() {
    const sc = scores();
    return D.stages.map((s) => ({
      s, score: sc[s.id],
      skills: s.skills.filter((x) => S.skills[x.id]).map((x) => x.t),
      labs: s.labs.filter((x) => S.labs[x.id]),
      certs: s.certs.filter((c, k) => S.certs[s.id + ":" + k]),
      project: S.projects[s.project.id] ? s.project : null,
      evidence: S.evidence.filter((e) => e.stage === s.id)
    }));
  }
  function portfolioView() {
    const p = S.profile, pd = portfolioData(), r = role();
    return `
      <div class="row noprint" style="justify-content:flex-end"><button class="btn" id="print">Print / Save PDF</button><button class="btn" id="dlhtml">Download HTML</button><button class="btn" id="dlmd">Download Markdown</button></div>
      <article class="port" id="portfolio">
        <div class="num">EVIDENCE PORTFOLIO · GENERATED ${esc(new Date().toISOString().slice(0, 10))}</div>
        <h1>${esc(p.name || "Your name")}</h1>
        <p>${esc(p.headline || "Add a headline on the Data page.")}</p>
        <p class="mut">Target: ${esc(r.name)} · Readiness ${readiness()}% ${p.github ? `· <a href="${esc(safeUrl(p.github))}">${esc(p.github)}</a>` : ""}</p>
        ${p.stack && p.stack.length ? `<p>${p.stack.map((x) => `<span class="tag">${esc(x)}</span>`).join(" ")}</p>` : ""}
        <div class="grid g2"><div class="card">${radar(scores(), r.target, 340)}</div>
          <div class="card"><h3>Stage scores</h3>${pd.map((x) => `<div class="gap"><span>${x.s.n}. ${esc(x.s.short)}</span><div class="bar"><i style="width:${x.score}%"></i></div><span>${x.score}%</span></div>`).join("")}</div></div>
        ${pd.filter((x) => x.skills.length || x.labs.length || x.certs.length || x.project || x.evidence.length).map((x) => `
          <section class="card sec"><h3>${x.s.n}. ${esc(x.s.name)} <span class="tag">${x.score}%</span></h3>
            ${x.evidence.map((e) => `<div class="ev"><a href="${esc(safeUrl(e.url))}">${esc(e.t)}</a></div>`).join("")}
            ${x.project ? `<p><b>Project shipped:</b> ${esc(x.project.t)}</p>` : ""}
            ${x.certs.length ? `<p><b>Certifications:</b> ${x.certs.map((c) => esc(c.t)).join(", ")}</p>` : ""}
            ${x.labs.length ? `<p><b>Labs completed:</b> ${x.labs.map((l) => `<a href="${esc(l.url)}">${esc(l.t)}</a>`).join(" · ")}</p>` : ""}
            ${x.skills.length ? `<p class="mut"><b>Skills:</b> ${x.skills.map(esc).join("; ")}</p>` : ""}
          </section>`).join("") || `<p class="mut">Nothing checked yet. Work a stage, or load a preset on the Data page.</p>`}
      </article>`;
  }
  function portfolioMarkdown() {
    const p = S.profile, pd = portfolioData();
    let m = `# ${p.name || "Evidence portfolio"}\n\n${p.headline || ""}\n\nTarget role: ${role().name} · Readiness ${readiness()}%\n${p.github ? `GitHub: ${p.github}\n` : ""}\n`;
    for (const x of pd) {
      if (!(x.skills.length || x.labs.length || x.certs.length || x.project || x.evidence.length)) continue;
      m += `## ${x.s.n}. ${x.s.name} (${x.score}%)\n\n`;
      for (const e of x.evidence) m += `- [${e.t}](${safeUrl(e.url)})\n`;
      if (x.project) m += `- Project shipped: ${x.project.t}\n`;
      if (x.certs.length) m += `- Certifications: ${x.certs.map((c) => c.t).join(", ")}\n`;
      if (x.labs.length) m += `- Labs: ${x.labs.map((l) => `[${l.t}](${l.url})`).join(", ")}\n`;
      if (x.skills.length) m += `- Skills: ${x.skills.join("; ")}\n`;
      m += "\n";
    }
    return m + `\n_Generated with GODMODE (https://forrest-jones.github.io/godmode/)_\n`;
  }

  function dataView() {
    const p = S.profile;
    return `
      <h1>Profile & data</h1>
      <p class="mut">Everything stays in this browser (localStorage). Export a JSON backup to move between devices. Nothing is uploaded.</p>
      <div class="grid g2">
        <form class="card grid" id="prof" style="gap:.6rem"><h3>Profile (public on your portfolio)</h3>
          <input type="text" name="name" placeholder="Public name" value="${esc(p.name)}" maxlength="80">
          <input type="text" name="headline" placeholder="Headline" value="${esc(p.headline)}" maxlength="200">
          <input type="url" name="github" placeholder="https://github.com/you" value="${esc(p.github)}">
          <input type="text" name="stack" placeholder="Stack, comma separated" value="${esc((p.stack || []).join(", "))}">
          <p class="mut" style="font-size:.8rem;margin:0">Don't put phone, email, address or date of birth here if you'll share the portfolio publicly.</p>
          <button class="btn p" type="submit">Save profile</button></form>
        <div class="card grid" style="gap:.6rem"><h3>Backup, presets, reset</h3>
          <div class="row"><button class="btn" id="export">Export JSON</button><label class="btn">Import JSON<input type="file" id="import" accept="application/json" hidden></label></div>
          <div class="row"><button class="btn" id="preset">Load Forrest Jones preset</button><button class="btn" id="reset" style="border-color:#5a2232">Reset everything</button></div>
          <p class="mut" style="font-size:.82rem">The preset pre-checks only skills backed by public repos or stated experience (Shorline, Collapse, Q-Day Radar, MambaShield, NeverDown, LifeOS, CTO at Solomon Energy of Texas). Labs and certs start unchecked: they have to be earned. Loading it merges into your current data.</p>
          <p class="mut" style="font-size:.82rem">Last saved: ${esc(S.updated || "never")}</p></div>
      </div>`;
  }

  function libraryView() {
    const byStage = {};
    for (const c of CR.categories || []) (byStage[c.stage] ||= []).push(c);
    return `
      <div class="num">CLAUDE-RED · ${CR.skill_count || 0} SKILLS · ${CR.category_count || (CR.categories||[]).length} CATEGORIES · ${esc(CR.license || "MIT")}</div>
      <h1>Offensive Security <span class="g">Skill Library</span></h1>
      <p class="mut"><a href="${esc(CR.repo)}" target="_blank" rel="noopener">claude-red</a> by ${esc(CR.authors)} is a curated library of offensive-security <code>SKILL.md</code> files for Claude. Each skill primes an agent with expert methodology for one attack surface. Mapped below onto GODMODE stages so you know when to reach for them.</p>
      ${BANNER}
      <div class="card"><h3>How to install (authorized lab use)</h3>
        <ol>
          <li>Clone the MIT-licensed repo: <code>git clone https://github.com/SnailSploit/claude-red.git</code></li>
          <li>Install into your Claude skills directory: <code>./install.sh --target ~/.claude/skills</code> (or <code>--category web</code> for one category).</li>
          <li>In a Claude Code / Claude Desktop session pointed at <b>your own lab</b>, invoke the skill by name when practicing that attack surface.</li>
          <li>Keep a written authorization note (your own VMs, HTB VPN scope, PortSwigger labs, etc.) next to every engagement.</li>
        </ol>
        <p class="mut" style="font-size:.85rem">Credit: ${esc(CR.authors)}. License: ${esc(CR.license)}. Version indexed: ${esc(CR.version)}. GODMODE ships a read-only catalog of skill names and descriptions; the full SKILL.md bodies live in the upstream repo.</p>
      </div>
      ${D.stages.map((s) => {
        const cats = byStage[s.id] || [];
        if (!cats.length) return "";
        const n = cats.reduce((a, c) => a + c.skills.length, 0);
        return `<h2><a href="#/stage/${s.id}">Stage ${s.n}: ${esc(s.name)}</a> <span class="tag">${n} skills</span></h2>
          ${cats.map((c) => `<details class="cat"><summary>${esc(c.label)} <span class="tag">${c.skills.length}</span></summary>
            ${c.skills.map((sk) => `<div class="skill"><div class="nm">${esc(sk.name)}</div><div class="mut">${esc(sk.description)}</div>
              <div class="mut" style="font-size:.8rem">Upstream: <a href="${esc(CR.repo)}/tree/main/Skills/${esc(c.id)}/${esc(sk.name)}" target="_blank" rel="noopener">Skills/${esc(c.id)}/${esc(sk.name)}/SKILL.md</a></div></div>`).join("")}
          </details>`).join("")}`;
      }).join("")}`;
  }

  const notFound = () => `<h1>Not found</h1><p><a href="#/">Back to dashboard</a></p>`;

  /* ---------- actions ---------- */
  function applyPreset(name) {
    const pr = D.presets[name]; if (!pr) return;
    S.profile = { ...S.profile, ...pr.profile, stack: [...pr.profile.stack] };
    pr.skills.forEach((id) => (S.skills[id] = true));
    pr.projects.forEach((id) => (S.projects[id] = true));
    const have = new Set(S.evidence.map((e) => e.stage + "|" + e.url + "|" + e.t));
    pr.evidence.forEach((e) => { if (!have.has(e.stage + "|" + e.url + "|" + e.t)) S.evidence.push({ ...e }); });
    save(); toast("Forrest Jones preset loaded"); render();
  }
  function validImport(v) {
    if (!v || v.schema !== 1 || typeof v !== "object") return false;
    for (const k of ["skills", "labs", "certs", "projects", "notes"]) if (v[k] && typeof v[k] !== "object") return false;
    if (v.evidence && !Array.isArray(v.evidence)) return false;
    return true;
  }
  function download(name, text, type) {
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  const slug = () => (S.profile.name || "portfolio").toLowerCase().replace(/[^a-z0-9]+/g, "-");

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.matches("input[type=checkbox][data-kind]")) { S[t.dataset.kind][t.dataset.id] = t.checked; if (!t.checked) delete S[t.dataset.kind][t.dataset.id]; save(); render(true); }
    else if (t.id === "role") { S.profile.targetRole = t.value; save(); render(); }
    else if (t.id === "notes") { const id = location.hash.split("/")[2]; S.notes[id] = t.value; save(); toast("Notes saved"); }
    else if (t.id === "import" && t.files[0]) {
      t.files[0].text().then((txt) => { const v = JSON.parse(txt); if (!validImport(v)) throw new Error("bad file"); S = { ...blank(), ...v }; save(); toast("Imported"); render(); }).catch(() => toast("That file is not a GODMODE export"));
    }
  });
  document.addEventListener("submit", (e) => {
    e.preventDefault(); const f = new FormData(e.target);
    if (e.target.id === "evform") {
      const url = safeUrl(f.get("url")); if (!url) return toast("Use an http(s) link");
      S.evidence.push({ stage: location.hash.split("/")[2], t: String(f.get("t")).slice(0, 200), url }); save(); render();
    } else if (e.target.id === "prof") {
      S.profile = { ...S.profile, name: f.get("name").trim(), headline: f.get("headline").trim(), github: safeUrl(f.get("github")), stack: f.get("stack").split(",").map((x) => x.trim()).filter(Boolean) }; save(); toast("Profile saved");
    }
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.id === "loadPreset" || t.id === "preset") applyPreset("forrest");
    else if (t.id === "export") download(`godmode-${slug()}-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(S, null, 2), "application/json");
    else if (t.id === "reset") { if (confirm("Erase all progress in this browser?")) { S = blank(); save(); render(); } }
    else if (t.id === "print") window.print();
    else if (t.id === "dlmd") download(`${slug()}-portfolio.md`, portfolioMarkdown(), "text/markdown");
    else if (t.id === "dlhtml") {
      const css = [...document.styleSheets].map((ss) => { try { return [...ss.cssRules].map((r) => r.cssText).join("\n"); } catch { return ""; } }).join("\n");
      download(`${slug()}-portfolio.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(S.profile.name || "Portfolio")} · Evidence portfolio</title><style>${css}</style></head><body><main>${$("#portfolio").outerHTML}</main></body></html>`, "text/html");
    } else if (t.dataset.delev !== undefined) { S.evidence.splice(+t.dataset.delev, 1); save(); render(); }
  });

  function render(keepScroll) {
    const y = window.scrollY, [, view, id] = (location.hash || "#/").split("/");
    const html = !view ? dashboard() : view === "stage" ? stageView(id) : view === "plan" ? planView() : view === "library" ? libraryView() : view === "portfolio" ? portfolioView() : view === "data" ? dataView() : notFound();
    $("#app").innerHTML = html;
    document.querySelectorAll("nav a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#/" + (view || "")));
    keepScroll ? window.scrollTo(0, y) : window.scrollTo(0, 0);
  }
  $("#credit").innerHTML = `${esc(D.credit.t)} <a href="${esc(D.credit.url)}" target="_blank" rel="noopener">Watch the reel</a>.`;
  $("#checked").textContent = D.checked;
  window.addEventListener("hashchange", () => render());
  render();
})();
