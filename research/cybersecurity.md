# Cybersecurity & Pentesting Module Track — Verified GitHub Learning Path

All data pulled live via `gh api`/`gh search repos` (GitHub REST API) and WebSearch on 2026-07-02/03. Star counts and descriptions are exact API output at that timestamp.

---

## FOUNDATION

### 1. OWASP Juice Shop
- URL: https://github.com/juice-shop/juice-shop
- Stars: 13,427 (verified via API)
- Description: "Probably the most modern and sophisticated insecure web application"
- Why high quality: Actively updated (last push 2026-07-02), built-in scoreboard tracks 100+ real challenges (XSS, injection, broken auth, business logic) across OWASP Top 10 categories — living, gamified app.
- Labs: The app itself is the lab — deploy via Docker/npm and solve in-app challenges at increasing difficulty. Companion: [juice-shop/juice-shop-ctf](https://github.com/juice-shop/juice-shop-ctf) (473 stars, verified) formats challenges for CTFd/RootTheBox.
- Docs: https://owasp-juice.shop
- Stage: foundation | Maps to: Security+/PenTest+ (web fundamentals), eJPT

### 2. Damn Vulnerable Web Application (DVWA)
- URL: https://github.com/digininja/DVWA
- Stars: 13,308 (verified)
- Description: "Damn Vulnerable Web Application (DVWA)"
- Why high quality: Built-in Low/Medium/High/Impossible difficulty toggle per vulnerability class — practice the same bug (e.g. SQLi) at rising sophistication.
- Labs: PHP/MySQL app covering SQLi, XSS, CSRF, file upload/inclusion, command injection, brute force — deploy locally via Docker.
- Companion video: no single official series verified — UNVERIFIED, many community walkthroughs exist.
- Stage: foundation | Maps to: Security+/PenTest+, eJPT

### 3. TCM Security — Practical Ethical Hacking Resources
- URL: https://github.com/TCM-Course-Resources/Practical-Ethical-Hacking-Resources
- Stars: 6,083 (verified)
- Description: "Compilation of Resources from TCM's Practical Ethical Hacking Udemy Course"
- Why high quality: Companion repo to a full-scope beginner→intermediate course (networking, Linux/Windows privesc, AD basics, web app hacking, buffer overflows); 15 hours free on YouTube (confirmed via WebSearch, TCM Security Academy channel).
- Companion video: https://www.youtube.com/@TCMSecurityAcademy
- Sibling repos: [Linux-Privilege-Escalation-Resources](https://github.com/TCM-Course-Resources/Linux-Privilege-Escalation-Resources) (588 stars), [Windows-Privilege-Escalation-Resources](https://github.com/TCM-Course-Resources/Windows-Privilege-Escalation-Resources) (807 stars)
- Stage: foundation→intermediate bridge | Maps to: PenTest+, eJPT

---

## INTERMEDIATE

### 4. vulhub
- URL: https://github.com/vulhub/vulhub
- Stars: 20,915 (verified)
- Description: "Pre-Built Vulnerable Environments Based on Docker-Compose"
- Why high quality: Hundreds of docker-compose-able environments reproducing real, named CVEs (Log4Shell, Struts2, Shiro, etc.) — real-world exploit practice; actively updated (last push 2026-07-02).
- Labs: Each vuln has its own directory with docker-compose.yml + exploit walkthrough.
- Stage: intermediate | Maps to: eJPT, OSCP

### 5. HackTricks
- URL: https://github.com/HackTricks-wiki/hacktricks
- Stars: 11,731 (verified)
- Description: "Welcome to the page where you will find each trick/technique/whatever I have learnt in CTFs, real life apps, and reading researches and news."
- Why high quality: Living methodology encyclopedia the OSCP/HTB community references mid-engagement. Updated same-day (2026-07-02).
- Note: Reference companion, not a stand-alone lab — pair with vulhub/HTB/GOAD boxes.
- Stage: intermediate→advanced reference | Maps to: eJPT, OSCP

### 6. PayloadsAllTheThings
- URL: https://github.com/swisskyrepo/PayloadsAllTheThings
- Stars: 78,879 (verified — highest-starred repo in this whole list)
- Description: "A list of useful payloads and bypass for Web Application Security and Pentest/CTF"
- Why high quality: Massive, continuously updated (pushed 2026-07-03) payload/bypass library organized by vuln class; used as working reference during real CTFs/pentests.
- Note: Reference companion — apply against DVWA/Juice Shop/vulhub targets above.
- Stage: intermediate reference | Maps to: PenTest+, eJPT, OSCP

---

## ADVANCED

### 7. GOAD — Game of Active Directory
- URL: https://github.com/Orange-Cyberdefense/GOAD
- Stars: 7,994 (verified)
- Description: "game of active directory"
- Why high quality: Real, multi-VM vulnerable AD forest you stand up yourself (Vagrant/Ansible/Proxmox). Confirmed: full GOAD lab = 5 VMs/2 forests/3 domains; GOAD-Light = 3 VMs/2 domains; MINILAB = 2 VMs/1 domain; plus SCCM lab and unguided challenge labs (NHA, DRACARYS). Mirrors the AD portion of OSCP directly.
- Labs: https://orange-cyberdefense.github.io/GOAD/
- Stage: advanced | Maps to: OSCP (directly mirrors AD exam set)

### 8. lpeworkshop (Local Privilege Escalation Workshop)
- URL: https://github.com/sagishahar/lpeworkshop
- Stars: 2,097 (verified)
- Description: "Windows / Linux Local Privilege Escalation Workshop"
- Why high quality: Real conference workshop (PlatypusCon Sydney 2017, BSidesPerth 2017, CrikeyCon Brisbane 2018) with attack-tree curriculum, downloadable vulnerable lab VMs (Linux + Kali), exercise worksheets + walkthroughs, Windows setup script.
- Companion video: https://www.youtube.com/playlist?list=PLjG9EfEtwbvIrGFTx4XctK8IxkUJkAEqP
- Stage: advanced | Maps to: OSCP (privesc ~half the non-AD exam points)

### 9. Metasploit Framework
- URL: https://github.com/rapid7/metasploit-framework
- Stars: 38,483 (verified)
- Description: "Metasploit Framework"
- Why high quality: Industry-standard exploitation framework, used across virtually every engagement and box above for exploit delivery, post-exploitation, pivoting. Actively developed (pushed 2026-07-03).
- Companion course: Offensive Security's free "Metasploit Unleashed" — https://www.offsec.com/metasploit-unleashed/
- Stage: advanced | Maps to: PenTest+, eJPT, OSCP

### 10. PEASS-ng (linPEAS/winPEAS)
- URL: https://github.com/peass-ng/PEASS-ng
- Stars: 20,083 (verified)
- Description: "PEASS - Privilege Escalation Awesome Scripts SUITE (with colors)"
- Why high quality: Standard automated privesc-enumeration toolset run against essentially every OSCP/HTB box during the privesc phase.
- Stage: advanced | Maps to: OSCP

---

## OSCP CERT-PREP

### 11. SecLists
- URL: https://github.com/danielmiessler/SecLists
- Stars: 71,887 (verified)
- Description: "SecLists is the security tester's companion... usernames, passwords, URLs, sensitive data patterns, fuzzing payloads, web shells, and many more."
- Why high quality: Essential wordlist toolkit used throughout every OSCP lab machine and the exam itself for brute-forcing/fuzzing/directory discovery.
- Stage: cert_prep | Maps to: OSCP (used directly in exam methodology)

### 12. 0xsyr0/OSCP (OSCP Cheat Sheet)
- URL: https://github.com/0xsyr0/OSCP
- Stars: 3,771 (verified)
- Description: "OSCP Cheat Sheet"
- Why high quality: Actively maintained (pushed 2026-07-02), community-vetted command/technique reference matching the actual OSCP exam workflow (enumeration → foothold → privesc → AD).
- Alternative: [OlivierLaflamme/Cheatsheet-God](https://github.com/OlivierLaflamme/Cheatsheet-God) — 5,567 stars, "Penetration Testing Reference Bank - OSCP / PTP & PTX Cheatsheet" (higher-starred, broader scope).
- Stage: cert_prep | Maps to: OSCP directly

---

## Honorable mentions (not in the 12, flagged for later)
- [0x4D31/awesome-oscp](https://github.com/0x4D31/awesome-oscp) — 3,435 stars (verified) — curated meta-index for after the above are exhausted.
- [noraj/OSCP-Exam-Report-Template-Markdown](https://github.com/noraj/OSCP-Exam-Report-Template-Markdown) — 4,152 stars (verified) — report templates matching OffSec's required exam report format.

---

## OSCP: Live-Verified Exam Objectives, Format, Prerequisites (2026)

- **OSCP remains the industry gold standard for hands-on pentesting certification in 2026** — confirmed across Infosec Institute, Wiz, StationX, FlashGenius (2026 sources); strongest resume signal in offensive security, ahead of PNPT, HTB CPTS, SANS GPEN.
- **Course/cert vehicle:** OffSec's **PEN-200** (formerly PWK) — 20+ modules with hands-on labs, plus 9 challenge labs simulating a real engagement (computers, network security, web apps, basic cloud).
- **Exam format (unchanged 2026):** 23h45m hands-on hacking + 24h to write report. Pass threshold: 70/100.
  - Traditional pentesting machines: 20 pts each (10 foothold + 10 privesc) — up to 60 pts total.
  - **AD set mandatory**, 40 pts total (10+10+20 for DC), sequential attack chain, no bonus points to offset a missed AD chain.
- **Prerequisites:** None formally required — awarded purely on passing the exam. OffSec recommends prior Linux/Windows admin, networking, basic scripting familiarity.
- **New in 2026: OSCP+** — identical exam/skills, but expires 3 years from issuance. Original OSCP has no expiration.
- **Staged prerequisite path confirmed still valid:** Security+ (foundational concepts) → PenTest+ (methodology literacy) → eJPT (100%-practical entry cert from INE, explicitly recommended in 2026 sources as "the recommended starting certification") → OSCP as terminal mid-level credential. Sources warn against rushing straight to OSCP without this ramp.

Sources:
- https://help.offsec.com/hc/en-us/articles/360040165632-OSCP-Exam-Guide
- https://www.offsec.com/courses/pen-200/
- https://www.infosecinstitute.com/resources/professional-development/top-5-penetration-testing-certifications-security-professionals/
- https://www.wiz.io/academy/cloud-careers/pen-testing-certifications
- https://www.stationx.net/oscp-exam-guide/
- https://redteamguide.com/certifications/ejpt-review-2026/
- https://pentestmindmap.com/guide-start-pentesting
- https://www.offsec.com/metasploit-unleashed/
- https://academy.tcm-sec.com/p/practical-ethical-hacking-the-complete-course
