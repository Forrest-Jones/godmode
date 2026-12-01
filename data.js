/* GODMODE curriculum data. Every URL here is checked by scripts/check-links.mjs in CI.
   Cert prices are US list prices checked Dec 1, 2026; vendors change them, so confirm before paying. */
window.GODMODE_DATA = {
  version: "1.0.0",
  checked: "2026-12-01",
  stages: [
    {
      id: "linux", n: 1, name: "Linux & Shell", short: "Linux",
      why: "Every server, container, cloud VM and most security tooling runs on Linux. Fluency here is the floor for every later stage.",
      skills: [
        { id: "linux-nav", t: "Filesystem, users, groups, permissions (incl. SUID/SGID, ACLs)" },
        { id: "linux-proc", t: "Processes, services, systemd, cron, journald" },
        { id: "linux-text", t: "grep/sed/awk/jq pipelines for log triage" },
        { id: "linux-pkg", t: "Package management, kernel modules, boot chain" },
        { id: "linux-harden", t: "Host hardening: SSH, sudoers, firewall, CIS benchmark, auditd" },
        { id: "linux-container", t: "Namespaces, cgroups and how containers isolate (and don't)" }
      ],
      labs: [
        { id: "otw-bandit", t: "OverTheWire: Bandit (all levels)", url: "https://overthewire.org/wargames/bandit/", free: "Free" },
        { id: "pwn-luminarium", t: "pwn.college: Linux Luminarium", url: "https://pwn.college/linux-luminarium/", free: "Free" },
        { id: "thm-linux1", t: "TryHackMe: Linux Fundamentals Part 1", url: "https://tryhackme.com/room/linuxfundamentalspart1", free: "Free room" },
        { id: "linuxjourney", t: "Linux Journey (full track)", url: "https://linuxjourney.com/", free: "Free" },
        { id: "cmdchallenge", t: "cmdchallenge: one-liner drills", url: "https://cmdchallenge.com/", free: "Free" },
        { id: "otw-leviathan", t: "OverTheWire: Leviathan", url: "https://overthewire.org/wargames/leviathan/", free: "Free" }
      ],
      certs: [
        { t: "Linux Foundation LFCS", cost: "$445 list (frequent LF sales)", url: "https://training.linuxfoundation.org/certification/linux-foundation-certified-sysadmin-lfcs/", note: "Optional. Labs + a hardening repo prove more than the cert." }
      ],
      project: { id: "proj-linux", t: "Hardened-host-as-code", d: "An Ansible or shell role that takes a fresh Ubuntu VM to CIS Level 1, with Lynis scores before and after, auditd rules and a README explaining each control." }
    },
    {
      id: "net", n: 2, name: "Networking & Security Core", short: "Networking",
      why: "Attacks and detections both live on the wire. You need to read packets, DNS, TLS and routing the way a developer reads code.",
      skills: [
        { id: "net-osi", t: "TCP/IP, subnetting, routing, NAT, VLANs" },
        { id: "net-proto", t: "DNS, HTTP/2-3, TLS 1.3 handshake, SSH, SMB, Kerberos basics" },
        { id: "net-pcap", t: "Wireshark/tcpdump/Zeek packet and flow analysis" },
        { id: "net-fw", t: "Firewalls, IDS/IPS (Suricata), segmentation, zero trust" },
        { id: "net-core", t: "Security core: CIA, IAM, threat modeling, risk, GRC frameworks (NIST CSF, 800-53)" },
        { id: "net-cloudnet", t: "Cloud networking: VPC, security groups, private endpoints" }
      ],
      labs: [
        { id: "thm-net", t: "TryHackMe: What is Networking?", url: "https://tryhackme.com/room/whatisnetworking", free: "Free room" },
        { id: "thm-wireshark", t: "TryHackMe: Wireshark: The Basics", url: "https://tryhackme.com/room/wiresharkthebasics", free: "THM room (free or premium; check)" },
        { id: "mta", t: "Malware-Traffic-Analysis.net training exercises", url: "https://www.malware-traffic-analysis.net/training-exercises.html", free: "Free" },
        { id: "ws-samples", t: "Wireshark sample captures", url: "https://wiki.wireshark.org/SampleCaptures", free: "Free" },
        { id: "messer-net", t: "Professor Messer Network+ N10-009 course", url: "https://www.professormesser.com/network-plus/n10-009/n10-009-video/n10-009-training-course/", free: "Free video course" },
        { id: "messer-sec", t: "Professor Messer Security+ SY0-701 course", url: "https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/", free: "Free video course" },
        { id: "packettracer", t: "Cisco Packet Tracer (via NetAcad)", url: "https://www.netacad.com/cisco-packet-tracer", free: "Free with account" }
      ],
      certs: [
        { t: "CompTIA Security+ (SY0-701 / SY0-801)", cost: "$439 voucher ($579 with retake)", url: "https://www.comptia.org/en-us/certifications/security/", note: "The single most-requested HR filter for security roles. Highest ROI cert for a career changer." },
        { t: "CompTIA Network+", cost: "$399", url: "https://www.comptia.org/en-us/certifications/network/", note: "Skip if you can pass Security+ directly." },
        { t: "ISC2 Certified in Cybersecurity (CC)", cost: "$199 (free program closed May 20, 2026)", url: "https://www.isc2.org/certifications/cc", note: "Entry-level; nice-to-have only." }
      ],
      project: { id: "proj-net", t: "Segmented home lab with IDS", d: "OPNsense/pfSense VM with 3 VLANs (attacker, victim, monitoring), Suricata + Zeek on a span port, and a written traffic analysis of one Malware-Traffic-Analysis exercise." }
    },
    {
      id: "code", n: 3, name: "Code & Automation", short: "Code",
      why: "Security engineers who can ship code get hired over those who can only run tools. Python and Go cover 90% of security engineering.",
      skills: [
        { id: "code-py", t: "Python: requests, asyncio, parsing, packaging, typing" },
        { id: "code-go", t: "Go: concurrency, net/http, CLIs, static binaries" },
        { id: "code-bash", t: "Bash/PowerShell automation with shellcheck-clean scripts" },
        { id: "code-sql", t: "SQL (and the injection classes that come with it)" },
        { id: "code-git", t: "Git, CI/CD, code review, secure SDLC" },
        { id: "code-api", t: "REST/GraphQL APIs, auth flows (OAuth2/OIDC, JWT)" }
      ],
      labs: [
        { id: "atbs", t: "Automate the Boring Stuff with Python", url: "https://automatetheboringstuff.com/", free: "Free online" },
        { id: "ex-py", t: "Exercism: Python track", url: "https://exercism.org/tracks/python", free: "Free" },
        { id: "ex-go", t: "Exercism: Go track", url: "https://exercism.org/tracks/go", free: "Free" },
        { id: "go-tour", t: "A Tour of Go", url: "https://go.dev/tour/", free: "Free" },
        { id: "gobyex", t: "Go by Example", url: "https://gobyexample.com/", free: "Free" },
        { id: "pwn-intro", t: "pwn.college: Intro to Cybersecurity", url: "https://pwn.college/intro-to-cybersecurity/", free: "Free" }
      ],
      certs: [
        { t: "No cert needed", cost: "$0", url: "https://github.com/", note: "Public repos with tests and CI are the credential here." }
      ],
      project: { id: "proj-code", t: "Security CLI with tests + CI", d: "A Go or Python tool with unit tests, SBOM, signed releases and GitHub Actions (e.g. a log-to-Sigma event normalizer or a PQC crypto inventory scanner)." }
    },
    {
      id: "web", n: 4, name: "Web & AppSec Hacking", short: "Web/AppSec",
      why: "Web apps and APIs are where most real breaches and bug bounties happen. AppSec is also the most common on-ramp for developers into security.",
      skills: [
        { id: "web-burp", t: "Burp Suite workflow: proxy, repeater, intruder, extensions" },
        { id: "web-inj", t: "Injection: SQLi, XSS, SSTI, command injection, XXE" },
        { id: "web-auth", t: "Access control, IDOR, auth/session, OAuth and JWT flaws" },
        { id: "web-ssrf", t: "SSRF, request smuggling, deserialization, race conditions" },
        { id: "web-api", t: "OWASP API Top 10 testing" },
        { id: "web-sast", t: "Secure code review, SAST/DAST (Semgrep, CodeQL, ZAP)" }
      ],
      labs: [
        { id: "psa", t: "PortSwigger Web Security Academy (all apprentice + practitioner labs)", url: "https://portswigger.net/web-security", free: "Free" },
        { id: "psa-labs", t: "PortSwigger: full lab list", url: "https://portswigger.net/web-security/all-labs", free: "Free" },
        { id: "juice", t: "OWASP Juice Shop (self-hosted, 100+ challenges)", url: "https://owasp.org/www-project-juice-shop/", free: "Free" },
        { id: "h101", t: "Hacker101 CTF (HackerOne)", url: "https://ctf.hacker101.com/", free: "Free" },
        { id: "thm-owasp", t: "TryHackMe: OWASP Top 10 2021", url: "https://tryhackme.com/room/owasptop102021", free: "Free room" },
        { id: "owasp-api", t: "OWASP API Security Top 10", url: "https://owasp.org/API-Security/", free: "Free" },
        { id: "semgrep", t: "Semgrep rule writing (Semgrep docs + playground)", url: "https://semgrep.dev/docs/writing-rules/overview", free: "Free" }
      ],
      certs: [
        { t: "Burp Suite Certified Practitioner (BSCP)", cost: "$99 exam + Burp Pro $499/yr", url: "https://portswigger.net/web-security/certification", note: "Best value hands-on web cert. Respected by AppSec teams." },
        { t: "OffSec OSWA (WEB-200) / OSWE (WEB-300)", cost: "$1,749 bundle or $2,749/yr Learn One (list)", url: "https://www.offsec.com/pricing/", note: "Later-stage, after BSCP." }
      ],
      project: { id: "proj-web", t: "AppSec assessment package", d: "Full Juice Shop pentest report (exec summary, CVSS, repro, fix) plus a set of Semgrep rules that would have caught each bug, enforced in CI. Optional: one accepted bug bounty / VDP report." }
    },
    {
      id: "offsec", n: 5, name: "Offensive Ops & Active Directory", short: "Offensive",
      why: "Pentest and red-team roles want proof you can chain a full compromise in an enterprise network and write it up like a professional.",
      skills: [
        { id: "off-recon", t: "Recon and enumeration (nmap, ffuf, nuclei) on in-scope targets" },
        { id: "off-privesc", t: "Linux and Windows privilege escalation" },
        { id: "off-ad", t: "Active Directory: Kerberoasting, ACL abuse, ADCS, relay attacks" },
        { id: "off-c2", t: "Pivoting, tunneling, C2 concepts (lab only)" },
        { id: "off-bin", t: "Binary exploitation basics: stack, ROP, memory safety" },
        { id: "off-report", t: "Professional pentest reporting and rules of engagement" }
      ],
      labs: [
        { id: "htb-sp", t: "Hack The Box: Starting Point (free tier)", url: "https://www.hackthebox.com/hacker/hacking-labs", free: "Free tier" },
        { id: "thm-basicpt", t: "TryHackMe: Basic Pentesting", url: "https://tryhackme.com/room/basicpentestingjt", free: "Free room" },
        { id: "goad", t: "GOAD: Game of Active Directory (self-hosted)", url: "https://github.com/Orange-Cyberdefense/GOAD", free: "Free" },
        { id: "vulnhub", t: "VulnHub offline VMs", url: "https://www.vulnhub.com/", free: "Free" },
        { id: "pwn-college", t: "pwn.college: memory errors and exploitation dojos", url: "https://pwn.college/", free: "Free" },
        { id: "otw-narnia", t: "OverTheWire: Narnia", url: "https://overthewire.org/wargames/narnia/", free: "Free" },
        { id: "gtfobins", t: "GTFOBins reference (privesc)", url: "https://gtfobins.github.io/", free: "Free" }
      ],
      certs: [
        { t: "TCM PJPT then PNPT", cost: "PJPT $249; PNPT $499 (incl. retake + 12 mo training)", url: "https://certifications.tcm-sec.com/pnpt/", note: "Best practical value; report-heavy like a real engagement." },
        { t: "INE eJPT", cost: "$250 voucher (list)", url: "https://ine.com/security/certifications/ejpt-certification", note: "Entry-level practical." },
        { t: "OffSec OSCP+ (PEN-200)", cost: "$1,749 bundle / $2,749/yr Learn One list ($2,199 promo to Jan 4, 2027)", url: "https://www.offsec.com/courses/pen-200/", note: "HR-recognized pentest gold standard. Do it after PNPT if a job asks." }
      ],
      project: { id: "proj-off", t: "GOAD compromise report", d: "Domain-admin compromise of your own GOAD lab, written up as a client-grade pentest report with attack path graph (BloodHound), detections you would recommend and remediation." }
    },
    {
      id: "blue", n: 6, name: "Blue Team: SIEM, DFIR & Threat Hunting", short: "Blue Team",
      why: "Detection engineering and threat hunting are the highest-volume security jobs, and AI security teams need people who can see attacks in logs.",
      skills: [
        { id: "blue-siem", t: "SIEM queries: Splunk SPL, Elastic KQL/ES|QL, Sentinel KQL" },
        { id: "blue-sigma", t: "Detection engineering: Sigma rules mapped to MITRE ATT&CK" },
        { id: "blue-hunt", t: "Hypothesis-driven threat hunting" },
        { id: "blue-dfir", t: "DFIR: Windows event logs, memory (Volatility), triage" },
        { id: "blue-edr", t: "EDR/XDR telemetry, Sysmon, osquery" },
        { id: "blue-ir", t: "Incident response playbooks and post-incident reports" }
      ],
      labs: [
        { id: "btlo", t: "Blue Team Labs Online (free investigations)", url: "https://blueteamlabs.online/", free: "Free tier" },
        { id: "cyberdef", t: "CyberDefenders blue-team challenges", url: "https://cyberdefenders.org/blueteam-ctf-challenges/", free: "Free tier" },
        { id: "bots", t: "Splunk Boss of the SOC v3 dataset", url: "https://github.com/splunk/botsv3", free: "Free" },
        { id: "letsdefend", t: "LetsDefend SOC simulator", url: "https://letsdefend.io/", free: "Free tier" },
        { id: "sigma", t: "SigmaHQ rules repo", url: "https://github.com/SigmaHQ/sigma", free: "Free" },
        { id: "atomic", t: "Atomic Red Team (run in your own lab)", url: "https://github.com/redcanaryco/atomic-red-team", free: "Free" },
        { id: "attack", t: "MITRE ATT&CK", url: "https://attack.mitre.org/", free: "Free" },
        { id: "otrf", t: "OTRF Security-Datasets", url: "https://github.com/OTRF/Security-Datasets", free: "Free" }
      ],
      certs: [
        { t: "Centri (Security Blue Team) BTL1", cost: "£399 (~$500) training + exam", url: "https://www.centri.org/certifications/blue-team-level-1/", note: "Practical 24h IR exam; well regarded for SOC roles." },
        { t: "CompTIA CySA+", cost: "$439", url: "https://www.comptia.org/en-us/certifications/cybersecurity-analyst/", note: "HR-friendly analyst cert." }
      ],
      project: { id: "proj-blue", t: "Home SOC + detection pack", d: "Wazuh or Elastic SIEM ingesting your lab, 10+ Sigma detections tested with Atomic Red Team, each with ATT&CK ID, false-positive notes and a hunt write-up." }
    },
    {
      id: "cloud", n: 7, name: "Cloud & Kubernetes Security", short: "Cloud/K8s",
      why: "Most production now runs on AWS/GCP/Azure and Kubernetes. Cloud security engineers are among the best-paid and most in-demand.",
      skills: [
        { id: "cloud-iam", t: "Cloud IAM: least privilege, role chaining, policy analysis" },
        { id: "cloud-misconfig", t: "Common misconfigs: public buckets, metadata SSRF, over-permissive roles" },
        { id: "cloud-k8s", t: "Kubernetes security: RBAC, admission control, Pod Security, network policies" },
        { id: "cloud-supply", t: "Container and supply-chain security: SBOM, signing (cosign), image scanning" },
        { id: "cloud-iac", t: "IaC security: Terraform scanning, policy-as-code (OPA/Kyverno)" },
        { id: "cloud-detect", t: "Cloud detection: CloudTrail, GuardDuty, audit logs" }
      ],
      labs: [
        { id: "flaws", t: "flAWS (AWS)", url: "http://flaws.cloud/", free: "Free" },
        { id: "flaws2", t: "flAWS 2 (attacker + defender paths)", url: "http://flaws2.cloud/", free: "Free" },
        { id: "cloudgoat", t: "CloudGoat (Rhino Security Labs)", url: "https://github.com/RhinoSecurityLabs/cloudgoat", free: "Free (your AWS account)" },
        { id: "wizcsc", t: "Wiz Cloud Security Championship (monthly cloud CTF)", url: "https://cloudsecuritychampionship.com/", free: "Free" },
        { id: "awsgoat", t: "AWSGoat (INE Labs, deploy in your own account)", url: "https://github.com/ine-labs/AWSGoat", free: "Free (your AWS account)" },
        { id: "k8sgoat", t: "Kubernetes Goat", url: "https://madhuakula.com/kubernetes-goat/", free: "Free" },
        { id: "pwnedlabs", t: "Pwned Labs (free cloud labs)", url: "https://pwnedlabs.io/", free: "Free tier" },
        { id: "kubebench", t: "kube-bench (CIS for K8s)", url: "https://github.com/aquasecurity/kube-bench", free: "Free" },
        { id: "prowler", t: "Prowler (cloud posture)", url: "https://github.com/prowler-cloud/prowler", free: "Free" }
      ],
      certs: [
        { t: "CNCF CKS (Kubernetes Security Specialist)", cost: "$445 (incl. retake; CKA required first)", url: "https://www.cncf.io/training/certification/cks/", note: "Hands-on; strong signal for platform security." },
        { t: "AWS Certified Security - Specialty", cost: "$300", url: "https://aws.amazon.com/certification/certified-security-specialty/", note: "Most-requested cloud security cert." },
        { t: "ISC2 CCSP", cost: "$599 (requires 5 yrs experience)", url: "https://www.isc2.org/certifications/ccsp", note: "Later-career." }
      ],
      project: { id: "proj-cloud", t: "Break-then-fix cloud lab", d: "Terraform a deliberately weak AWS + EKS stack in your own free-tier account, attack it (CloudGoat style), then fix it with Kyverno/OPA policies, IAM tightening and Prowler + kube-bench before/after reports. Tear down after." }
    },
    {
      id: "ai", n: 8, name: "AI / LLM Security & Red Teaming", short: "AI Security",
      why: "The fastest-growing security specialty. Few people can both build LLM systems and break them; that combination is exactly what AI security teams hire for.",
      skills: [
        { id: "ai-owasp", t: "OWASP Top 10 for LLM Applications (2025) + Agentic threats" },
        { id: "ai-atlas", t: "MITRE ATLAS tactics/techniques and AI threat modeling" },
        { id: "ai-pi", t: "Prompt injection (direct and indirect), jailbreaks, data exfiltration via tools" },
        { id: "ai-agent", t: "Agent/MCP security: tool permissions, excessive agency, confused deputy" },
        { id: "ai-eval", t: "Automated red teaming and evals: garak, PyRIT, promptfoo" },
        { id: "ai-ml", t: "ML attacks: poisoning, model extraction, adversarial examples, supply chain (pickles)" },
        { id: "ai-gov", t: "AI governance: NIST AI RMF, ISO/IEC 42001, EU AI Act basics" }
      ],
      labs: [
        { id: "gandalf", t: "Lakera Gandalf (all levels)", url: "https://gandalf.lakera.ai/", free: "Free" },
        { id: "crucible", t: "Dreadnode Crucible AI red-team challenges", url: "https://crucible.dreadnode.io/", free: "Free" },
        { id: "ps-llm", t: "PortSwigger: Web LLM attacks labs", url: "https://portswigger.net/web-security/llm-attacks", free: "Free" },
        { id: "promptair", t: "Wiz: Prompt Airlines CTF", url: "https://promptairlines.com/", free: "Free" },
        { id: "owasp-llm", t: "OWASP GenAI Security Project: LLM Top 10", url: "https://genai.owasp.org/llm-top-10/", free: "Free" },
        { id: "atlas", t: "MITRE ATLAS", url: "https://atlas.mitre.org/", free: "Free" },
        { id: "garak", t: "NVIDIA garak LLM vulnerability scanner", url: "https://github.com/NVIDIA/garak", free: "Free" },
        { id: "pyrit", t: "Microsoft PyRIT", url: "https://github.com/Azure/PyRIT", free: "Free" },
        { id: "promptfoo", t: "promptfoo red-team evals", url: "https://github.com/promptfoo/promptfoo", free: "Free" },
        { id: "dvla", t: "Damn Vulnerable LLM Agent", url: "https://github.com/ReversecLabs/damn-vulnerable-llm-agent", free: "Free" },
        { id: "nist-airmf", t: "NIST AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework", free: "Free" }
      ],
      certs: [
        { t: "CompTIA SecAI+ (CY0-001)", cost: "$298 ($332 with retake)", url: "https://www.comptia.org/en-us/certifications/secai/", note: "New (Feb 2026). HR-readable AI security signal." },
        { t: "OffSec OSAI (AI-300 AI Red Teamer)", cost: "Via Learn One: $2,749/yr list ($2,199 promo to Jan 4, 2027)", url: "https://www.offsec.com/products/learn-one/", note: "Most rigorous AI red-team cert; only if an employer pays." },
        { t: "INE eAIS (AI Systems Security Specialist)", cost: "$250-450 voucher list", url: "https://ine.com/", note: "Mid-priced practical option." }
      ],
      project: { id: "proj-ai", t: "Red-team-your-own-agent harness", d: "A tool-using agent with an MCP server you own, attacked with garak + PyRIT + promptfoo (direct/indirect injection, tool abuse, data exfil). Findings mapped to OWASP LLM Top 10 and ATLAS IDs, guardrail fixes, and a regression suite in CI. Publish the write-up." }
    },
    {
      id: "pqc", n: 9, name: "Post-Quantum & Applied Cryptography", short: "PQC/Crypto",
      why: "NIST IR 8547 deprecates RSA/ECC by 2030 and disallows them by 2035. Every enterprise needs crypto inventory and migration engineers, and very few exist.",
      skills: [
        { id: "pqc-basics", t: "Applied crypto: AEAD, KDFs, signatures, PKI, TLS internals" },
        { id: "pqc-attacks", t: "Crypto attacks: padding oracles, nonce reuse, weak RNG, timing" },
        { id: "pqc-nist", t: "FIPS 203/204/205 (ML-KEM, ML-DSA, SLH-DSA) and hybrid KEMs" },
        { id: "pqc-inventory", t: "Crypto inventory / CBOM (CycloneDX 1.6) and migration planning" },
        { id: "pqc-policy", t: "Policy: NIST IR 8547, NSM-10, OMB M-23-02, CNSA 2.0, Mosca's theorem" },
        { id: "pqc-quantum", t: "Quantum computing basics (Qiskit) and honest threat timelines" }
      ],
      labs: [
        { id: "cryptohack", t: "CryptoHack", url: "https://cryptohack.org/", free: "Free" },
        { id: "cryptopals", t: "Cryptopals challenges", url: "https://cryptopals.com/", free: "Free" },
        { id: "nist-pqc", t: "NIST Post-Quantum Cryptography project", url: "https://csrc.nist.gov/projects/post-quantum-cryptography", free: "Free" },
        { id: "fips203", t: "FIPS 203 (ML-KEM)", url: "https://csrc.nist.gov/pubs/fips/203/final", free: "Free" },
        { id: "fips204", t: "FIPS 204 (ML-DSA)", url: "https://csrc.nist.gov/pubs/fips/204/final", free: "Free" },
        { id: "oqs", t: "Open Quantum Safe (liboqs, oqs-provider)", url: "https://openquantumsafe.org/", free: "Free" },
        { id: "cbom", t: "CycloneDX CBOM", url: "https://cyclonedx.org/capabilities/cbom/", free: "Free" },
        { id: "ibmq-learn", t: "IBM Quantum Learning", url: "https://quantum.cloud.ibm.com/learning", free: "Free" }
      ],
      certs: [
        { t: "No mainstream PQC certification exists yet", cost: "$0", url: "https://pqca.org/", note: "Proof = shipped tools and upstream contributions (OQS / PQCA). This is where open source beats certs." }
      ],
      project: { id: "proj-pqc", t: "PQC migration toolkit", d: "A scanner that inventories quantum-vulnerable crypto across code, certs, deps and TLS and emits CBOM + SARIF mapped to FIPS 203/204/205 and IR 8547, plus a hybrid ML-KEM TLS test in your own lab." }
    },
    {
      id: "career", n: 10, name: "Career: Job-Ready", short: "Career",
      why: "Skills don't get you hired; evidence and a story do. This stage turns stages 1-9 into a portfolio, public write-ups and interviews.",
      skills: [
        { id: "car-portfolio", t: "Public evidence portfolio: repos, write-ups, reports" },
        { id: "car-ctf", t: "Competitive CTF / leaderboard presence" },
        { id: "car-bounty", t: "At least one valid bug bounty / VDP / AI bounty finding" },
        { id: "car-resume", t: "Security-targeted resume mapped to NICE work roles" },
        { id: "car-interview", t: "Technical interview prep: system design for security, live triage" },
        { id: "car-network", t: "Community: conference talks/CFPs, OWASP chapter, writing" }
      ],
      labs: [
        { id: "picoctf", t: "picoCTF practice gym", url: "https://picoctf.org/", free: "Free" },
        { id: "ctftime", t: "CTFtime: upcoming CTFs", url: "https://ctftime.org/", free: "Free" },
        { id: "h1-hacker101", t: "Hacker101 (HackerOne) videos", url: "https://www.hacker101.com/", free: "Free" },
        { id: "huntr", t: "huntr: AI/ML open-source bug bounty", url: "https://huntr.com/", free: "Free" },
        { id: "0din", t: "0DIN: GenAI bug bounty", url: "https://0din.ai/", free: "Free" },
        { id: "nice", t: "NICE Workforce Framework (work roles)", url: "https://niccs.cisa.gov/workforce-development/nice-framework", free: "Free" },
        { id: "cyberseek", t: "CyberSeek career pathway", url: "https://www.cyberseek.org/pathway.html", free: "Free" },
        { id: "nolan", t: "Grace Nolan's security interview notes", url: "https://github.com/gracenolan/Notes", free: "Free" }
      ],
      certs: [
        { t: "No new cert", cost: "$0", url: "https://www.cyberseek.org/pathway.html", note: "Security+ (stage 2) plus one practical cert (BSCP or PNPT) is enough to clear most filters." }
      ],
      project: { id: "proj-career", t: "Evidence portfolio + 3 public write-ups", d: "Publish the GODMODE portfolio page, three technical write-ups (one AI red-team, one AppSec/offensive, one PQC) and one disclosed finding. Link them from the resume header." }
    }
  ],

  roles: {
    "ai-sec": { name: "AI Security Engineer / LLM Red Teamer", target: { linux: 60, net: 60, code: 80, web: 70, offsec: 45, blue: 45, cloud: 65, ai: 90, pqc: 25, career: 75 } },
    "offsec": { name: "AppSec / Offensive Security Engineer", target: { linux: 75, net: 70, code: 70, web: 90, offsec: 85, blue: 40, cloud: 55, ai: 45, pqc: 20, career: 75 } },
    "pqc": { name: "Quantum-Safe / Crypto Security Engineer", target: { linux: 60, net: 70, code: 80, web: 50, offsec: 35, blue: 35, cloud: 60, ai: 35, pqc: 90, career: 75 } },
    "cloud": { name: "Cloud / Platform Security Engineer", target: { linux: 75, net: 70, code: 70, web: 55, offsec: 45, blue: 60, cloud: 90, ai: 45, pqc: 30, career: 70 } }
  },

  /* Forrest Jones preset: only skills backed by public evidence or stated experience are pre-checked.
     Labs and certs start unchecked on purpose: they have to be earned. */
  presets: {
    forrest: {
      profile: {
        name: "Forrest Jones",
        headline: "CTO, Solomon Energy of Texas (since Jan 2022) | AI engineering, LLMOps and post-quantum security tooling",
        github: "https://github.com/Forrest-Jones",
        targetRole: "ai-sec",
        stack: ["Python", "SQL", "Go", "Solidity", "Kubernetes", "AWS", "GCP", "Docker", "LLMOps", "MCP", "Hugging Face"]
      },
      skills: [
        "linux-nav", "linux-proc", "linux-text", "linux-pkg", "linux-container",
        "net-osi", "net-proto", "net-cloudnet",
        "code-py", "code-go", "code-bash", "code-sql", "code-git", "code-api",
        "web-api",
        "blue-edr",
        "cloud-iam", "cloud-k8s", "cloud-supply", "cloud-iac",
        "ai-owasp", "ai-agent", "ai-gov",
        "pqc-basics", "pqc-nist", "pqc-inventory", "pqc-policy", "pqc-quantum",
        "car-portfolio"
      ],
      projects: ["proj-code", "proj-pqc"],
      evidence: [
        { stage: "pqc", t: "Shorline: post-quantum migration scanner (code, certs, deps, TLS/SSH) emitting CycloneDX 1.6 CBOM + SARIF, mapped to FIPS 203/204/205, IR 8547, CNSA 2.0", url: "https://github.com/Forrest-Jones/shorline" },
        { stage: "pqc", t: "Collapse: verifiable quantum randomness beacon (IBM quantum hardware entropy, SP 800-90B health tests, drand mix, ML-DSA signed pulses, in-browser verifier)", url: "https://github.com/Forrest-Jones/collapse" },
        { stage: "pqc", t: "Q-Day Radar: harvest-now-decrypt-later exposure scanner + Shor/Grover/QRNG demos on IBM Quantum (Qiskit)", url: "https://github.com/Forrest-Jones/qday-radar" },
        { stage: "code", t: "Shorline + Collapse: production Python/Go-style tooling with CI", url: "https://github.com/Forrest-Jones/shorline" },
        { stage: "ai", t: "MambaShield: behavior-based detector for LLM-powered polymorphic malware (defensive)", url: "https://github.com/Forrest-Jones/mambashield" },
        { stage: "ai", t: "NeverDown: local OpenAI/Anthropic-compatible gateway with multi-provider failover (LLMOps)", url: "https://github.com/Forrest-Jones/neverdown" },
        { stage: "ai", t: "LifeOS: MCP-based context vault wired into multiple AI agents", url: "https://github.com/Forrest-Jones/lifeos" },
        { stage: "blue", t: "MambaShield detections: LLM API + in-memory exec + webhook exfil behaviors", url: "https://github.com/Forrest-Jones/mambashield" },
        { stage: "net", t: "NetAtlas: AS backbone, undersea cables and route mapping", url: "https://github.com/Forrest-Jones/netatlas" },
        { stage: "web", t: "PhishPeel: phishing link/header analyzer (defensive)", url: "https://github.com/Forrest-Jones/phishpeel" },
        { stage: "web", t: "Secure Coach for Jira: triages security bugs to OWASP/CWE", url: "https://github.com/Forrest-Jones/secure-coach-forge" },
        { stage: "offsec", t: "ShadowScope: attacker's-eye exposure dashboard for assets you own", url: "https://github.com/Forrest-Jones/shadowscope" },
        { stage: "cloud", t: "CTO, Solomon Energy of Texas (since Jan 2022): Kubernetes, AWS, GCP and Docker in production", url: "https://github.com/Forrest-Jones" },
        { stage: "career", t: "GitHub portfolio: 20+ public security, AI and quantum repos", url: "https://github.com/Forrest-Jones" }
      ]
    }
  },

  credit: {
    t: "Inspired by the CyberWithHarsh reel 'The Cybersecurity Roadmap You're Probably Missing' (10 stages, Learn / Lab / Share / Grow).",
    url: "https://www.facebook.com/share/r/1EAfFLmkEG/"
  }
};
