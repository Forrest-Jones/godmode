# GODMODE

**The 10-stage cybersecurity career OS.** Free labs, honest cert costs, proof-of-skill projects, a skills radar, a gap-driven 30/60/90 plan, an evidence portfolio, and a mapped Offensive Security Skill Library.

Live site: **https://forrest-jones.github.io/godmode/**

> Inspired by the [CyberWithHarsh reel](https://www.facebook.com/share/r/1EAfFLmkEG/) *"The Cybersecurity Roadmap You're Probably Missing"* (Learn · Lab · Share · Grow). Offensive skill catalog powered by [claude-red](https://github.com/SnailSploit/claude-red) (MIT · SnailSploit & Mixbanana).

## Why GODMODE (not another checklist)

Most cyber roadmaps are a list of courses. GODMODE is a **career operating system**:

1. **10 stages**, from Linux and networking through web/AppSec, Active Directory offensive ops, SIEM/threat hunting, cloud and Kubernetes, **AI/LLM red teaming**, and **post-quantum cryptography**, ending in a job-ready portfolio.
2. Every stage has **free hands-on labs** with working links (pwn.college, OverTheWire, PortSwigger, TryHackMe free rooms, Blue Team Labs, HackTheBox free tier, Lakera Gandalf, Dreadnode Crucible, CryptoHack, CloudGoat, …), **honest US list-price cert costs**, and **one proof-of-skill project**.
3. **Progress tracking** in `localStorage`, with JSON export/import so you can move between devices. Nothing is uploaded.
4. A **skills radar** that overlays your proven level against a target role (AI Security, AppSec/Offensive, Quantum-Safe Crypto, Cloud/Platform).
5. An auto-generated **30/60/90 plan** that always starts from your biggest gaps and only recommends free resources.
6. An **evidence portfolio** you can print or download as Markdown/HTML and put in a resume header.
7. A **Forrest Jones preset** that pre-checks only skills backed by public proof (Shorline, Collapse, Q-Day Radar, MambaShield, NeverDown, LifeOS, NetAtlas, CTO at Solomon Energy of Texas since Jan 2022). Labs and certs start unchecked — they have to be earned.
8. An **Offensive Security Skill Library** that maps all **79** [claude-red](https://github.com/SnailSploit/claude-red) skills (23 categories) onto the relevant GODMODE stages, with a hard **lab-only** banner on every page.

## The 10 stages

| # | Stage | Proof project (example) |
|---|---|---|
| 1 | Linux & Shell | Hardened-host-as-code (CIS Level 1 + Lynis) |
| 2 | Networking & Security Core | Segmented home lab with Suricata/Zeek |
| 3 | Code & Automation | Security CLI with tests + CI |
| 4 | Web & AppSec Hacking | Juice Shop pentest report + Semgrep rules |
| 5 | Offensive Ops & Active Directory | GOAD domain-admin compromise report |
| 6 | Blue Team: SIEM, DFIR & Threat Hunting | Home SOC + Sigma detection pack |
| 7 | Cloud & Kubernetes Security | Break-then-fix AWS/EKS lab |
| 8 | AI / LLM Security & Red Teaming | Red-team-your-own-agent harness |
| 9 | Post-Quantum & Applied Cryptography | PQC migration toolkit (CBOM + SARIF) |
| 10 | Career: Job-Ready | Evidence portfolio + 3 public write-ups |

## Scoring

Per stage:

- **50%** skills you can prove
- **30%** free labs completed
- **20%** proof-of-skill project shipped

Role readiness = how much of the selected role's target radar you already cover.

## Offensive Security Skill Library (claude-red)

[claude-red](https://github.com/SnailSploit/claude-red) is a curated library of offensive-security `SKILL.md` files for Claude (MIT, by **SnailSploit & Mixbanana**). GODMODE indexes all 79 skills across 23 categories and maps them onto stages 4–9 (web, offensive, cloud, AI, PQC/crypto, networking).

**Authorized use only.** Every library page carries this banner:

> Use these skills **only** against systems you own, VMs you control, or sanctioned legal-practice platforms (HackTheBox, TryHackMe, pwn.college, PortSwigger Web Security Academy, VulnHub, self-hosted DVWA / Juice Shop / GOAD). Never against third parties, production, or anyone who did not authorize the test. Unauthorized access is a crime.

### Install for authorized lab practice (MIT permits reuse)

```bash
git clone https://github.com/SnailSploit/claude-red.git
cd claude-red
./install.sh --target ~/.claude/skills          # all categories
./install.sh --target ~/.claude/skills --category web   # one category
```

Then, in a Claude Code / Claude Desktop session pointed at **your own lab**, invoke the skill by name. Keep a written authorization note next to every engagement.

GODMODE ships a **read-only catalog** of skill names and short descriptions. The full `SKILL.md` bodies live in the upstream repo. Credit: SnailSploit & Mixbanana.

## Privacy

- Progress lives in your browser only (`localStorage`). Export/import JSON to back it up.
- The public portfolio should **not** include phone, email, address or date of birth.
- No analytics, no cookies, no third-party scripts.

## Run locally

```bash
# any static server
python3 -m http.server 8080 -d .
# open http://localhost:8080
```

## CI

Every push runs:

- `node scripts/validate.mjs` — schema integrity (10 stages, ≥5 free labs each, unique IDs, no PII in presets)
- `node scripts/check-links.mjs` — every lab, cert and evidence URL must not 404

## Ethics

GODMODE teaches defensive and authorized offensive skills. Attack only systems you own or have written permission to test. Free tiers only; no purchases are required to use this app. Cert prices shown are US list prices checked on the date in `data.js` — confirm with the vendor before paying.

## Credits

- Roadmap structure inspired by **CyberWithHarsh**, *"The Cybersecurity Roadmap You're Probably Missing"*.
- Offensive skill catalog from **[claude-red](https://github.com/SnailSploit/claude-red)** by **SnailSploit & Mixbanana** (MIT).
- Built and maintained by **Forrest Jones**.

## License

MIT — see [LICENSE](LICENSE). Upstream claude-red content remains under its own MIT license and copyright.
