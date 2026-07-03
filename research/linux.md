# Linux Command Line / SysAdmin Track — verified 2026-07-02/03

All data pulled live via `gh api` (authenticated) and WebSearch. Dropped low-quality candidates after checking (kbush2/linux-labs = 0 stars, enriqueworkspace/system-admin-labs = 7 stars, MaheshShukla1/... = 78 stars). Deliberately excluded `jlevy/the-art-of-command-line` (161k stars) and `denysdovhan/bash-handbook` (6k stars) — verified live as single-doc/reference material with no exercises directory, fails the "not readme-only theory" requirement despite popularity.

---

## FOUNDATION

### 1. bobbyiliev/introduction-to-bash-scripting
- URL: https://github.com/bobbyiliev/introduction-to-bash-scripting
- Stars: 6,117 (live) | Last push: 2026-02-11
- Free open-source bash scripting eBook, worked examples/exercises woven through chapters (`ebook/en/content/`).
- Why quality: actively updated, widely cited in DevOps learning circles, practical examples not just theory.
- Stage: Foundation | Cert map: pre-LPIC/pre-RHCSA shell fluency

### 2. bobbyiliev/101-linux-commands
- URL: https://github.com/bobbyiliev/101-linux-commands
- Stars: 959 (live) | Last push: 2026-03-24
- Open-source eBook + CLI tool, 101 essential commands with practical examples; recommends a real Linux VM (DigitalOcean) to practice each.
- Stage: Foundation | Cert map: LPIC-1/Linux+ command coverage, RHCSA prerequisite fluency

### 3. snori74/linuxupskillchallenge
- URL: https://github.com/snori74/linuxupskillchallenge
- Stars: 3,427 (live) | **ARCHIVED** (last push 2021-03-01)
- 21-day structured challenge (`01.md`-`21.md`), each day a real hands-on sysadmin task on your own remote Linux server (users, permissions, cron, logs, services, SSH hardening).
- Why quality: genuinely task-based, checklist of commands to run on a live box. Flagged as archived/5yr-stale but content uses stable core tools, still widely recommended.
- Stage: Foundation | Cert map: LPIC-1/Linux+ foundation, feeds RHCSA daily-ops objectives

**Bonus companion (not core-counted): kodekloudhub/linux-basics-course** — 2,033 stars, last push 2024-07-18. Repo is docs/notes only; actual labs live on KodeKloud's free platform (kodekloud.com). Companion pointer, not standalone lab repo.

---

## INTERMEDIATE

### 4. learnbyexample/cli-computing (renamed from Linux_command_line)
- URL: https://github.com/learnbyexample/cli-computing
- Stars: 689 (live) | Last push: 2025-12-26
- Verified real `exercises/` and `example_files/` dirs alongside the guide.
- Why quality: author (Sundeep Agarwal) is a known CLI/regex/text-processing technical writer; exercises runnable against provided sample files.
- Stage: Intermediate | Cert map: shell scripting fluency for RHCSA + text-processing skills

### 5. bregman-arie/devops-exercises
- URL: https://github.com/bregman-arie/devops-exercises
- Stars: 83,001 (live) | Last push: 2025-12-27
- Verified `exercises/shell/` and `topics/linux/exercises` dirs with real tasks, plus ~2,600 interview-style Q&A across Linux/networking/containers.
- Why quality: huge community, constantly updated, hands-on tasks with solutions.
- Stage: Intermediate → bridges into Advanced (also networking/DNS/virtualization basics)

---

## ADVANCED (security hardening / auditing)

### 6. CISOfy/lynis
- URL: https://github.com/CISOfy/lynis
- Stars: 15,868 (live) | Last push: 2026-06-25
- Real security-auditing tool: run `lynis audit system` against your own box, get a hardening/compliance report (HIPAA/ISO27001/PCI DSS), remediate — this IS the lab.
- Companion video (third-party, not official): https://www.youtube.com/watch?v=FYnrfkkVKD8
- Stage: Advanced | Cert map: security-hardening relevant to RHCSA/RHCE production-readiness

### 7. dev-sec/linux-baseline
- URL: https://github.com/dev-sec/linux-baseline
- Stars: 874 (live) | Last push: 2026-05-26
- InSpec compliance profile, real test controls (`controls/os_spec.rb`, `package_spec.rb`, `sysctl_spec.rb`) — lab = run against a VM, read failures, fix, re-run.
- Stage: Advanced | Cert map: hardening/compliance, DevSecOps-adjacent

### 8. konstruktoid/hardening
- URL: https://github.com/konstruktoid/hardening
- Stars: 1,714 (live) | Last push: 2026-06-22
- Ansible role hardening Ubuntu (systemd edition); lab = apply to test VM, diff before/after, understand each control.
- Stage: Advanced | Cert map: hardening + ties into RHCE's Ansible focus

---

## RHCSA/RHCE CERT-PREP

### 9. sandervanvugt/rhcsa9
- URL: https://github.com/sandervanvugt/rhcsa9
- Stars: 43 (live, course-companion repo not general-audience) | Last push: 2025-06-12
- Verified `labs/` dir with real auto-grading scripts (`live-lab1-grade.sh` ... `live-lab15-grade.sh`, `live-mini-exam-grade.sh`) — genuine practice-exam labs with pass/fail checking.
- Companion video: https://www.youtube.com/playlist?list=PLC5eRS3MXpp-UH8wAJiouMThyhLgGHD3Y (some free lessons; full course paid via O'Reilly/Pearson InformIT). Author Sander van Vugt is a widely-recognized RHCSA/RHCE trainer.
- Stage: Cert-prep | Cert map: **RHCSA (EX200)**

### 10. sandervanvugt/rhce9
- URL: https://github.com/sandervanvugt/rhce9
- Stars: 29 (live) | Last push: 2025-09-23
- Verified genuine Ansible playbooks/exercises (`lab.yml`, `lab5.yaml`, `lab7.yml`, `lab12-tasks.yml`, `lesson11-lab/`, `exercise134-tasks.yaml`, `roles/`) — real automation lab files.
- Companion video: RHEL8 edition free playlist found — https://www.youtube.com/playlist?list=PLC5eRS3MXpp9-is2uG7HoEFjQswc5d0mM; free full RHEL9 playlist NOT confirmed (paid course only per search) — UNVERIFIED.
- Stage: Cert-prep | Cert map: **RHCE (EX294 — Ansible Automation)**

---

## RHCSA/RHCE verification — live findings (2026-07-02/03)

- **RHCSA/RHCE remain the most respected Linux certs going into 2026** — repeatedly described as "gold standard," especially enterprise/government hiring. RHCE requires a valid RHCSA first (not standalone).
- **RHCSA (EX200)** confirmed **100% performance-based** — no multiple choice. Live RHEL VM with broken/unconfigured systems, fix to spec within time limit. Current objectives (RHEL 9/10 track): core CLI, boot/runlevel/process management, local storage (partitions+LVM), filesystem config (permissions, ACLs, encryption, NFS), software management (RPM/DNF/Flatpak), and **new for RHEL10-based exam: Podman container objectives** (running containers, port mapping, volumes, persistence).
- **RHCE (EX294)** built entirely around **Ansible Automation** at enterprise-admin level, also performance-based.
- **LPIC-1 / CompTIA Linux+ verdict:** NOT required stepping stones for going straight to RHCSA. Recommended mainly for (a) US employers requiring CompTIA (some federal/DoD-adjacent roles need Linux+ for 8570 compliance), or (b) European market where LPI is sometimes preferred. RHCSA "carries the most hiring weight" regardless of region, doesn't assume prior cert. **Recommendation: skip LPIC-1/Linux+ entirely** unless a specific US-federal job requirement — foundation-tier repos above (`linuxupskillchallenge`, `101-linux-commands`, `introduction-to-bash-scripting`) already cover the same ground.

Sources consulted (live): redhat.com RHCSA/EX200 pages, webasha.com RHCSA RHEL10 v10 guide, certland.net 2026 RHCSA study guide, truecert.co 2026 cert comparison, kilala.nl entry-level Linux cert comparison, networkershome.com 2026 cert guide.
