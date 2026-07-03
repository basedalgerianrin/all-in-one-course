# Networking Module Track — Foundation → CCNA/CCNP Cert-Prep (verified 2026-07-03)

All star counts pulled live via `gh api`, WebSearch, WebFetch. Unverified claims marked explicitly.

---

## FOUNDATION

### 1. wlabatey/computer_networking_a_top_down_approach
- URL: https://github.com/wlabatey/computer_networking_a_top_down_approach — 75 stars
- Description: Assignments and Wireshark labs for Kurose & Ross's "Computer Networking: A Top-Down Approach," 7th ed.
- Why good: Real hands-on packet capture/analysis exercises. Verified dirs: `assignments/`, `other_labs/`, `wireshark_labs/`.
- Stage: foundation. No cert mapping — protocol-analysis fundamentals feed both CCNA/CCNP.

### 2. MaheshShukla1/complete-networking-guide-osi-tcpip-subnetting-security
- URL: https://github.com/MaheshShukla1/complete-networking-guide-osi-tcpip-subnetting-security — 92 stars
- Description: OSI/TCP-IP, subnetting/CIDR, NAT/VPN/firewall — aimed at CCNA/Network+/Security+.
- Caveat: 3 theory PDFs only, no labs. Reading companion only, pair with #1 and #3.
- Stage: foundation (theory only).

### 3. harismuneer/Network-Simulation-Using-Cisco-Packet-Tracer
- URL: https://github.com/harismuneer/Network-Simulation-Using-Cisco-Packet-Tracer — 122 stars
- Description: Classless (VLSM) subnetting + RIPv2 design exercise for a 3-company network, in Packet Tracer.
- Why good: real downloadable/runnable topology (`main/main file.pkt`).
- Stage: foundation → intermediate bridge. Maps to CCNA (subnetting, RIPv2).

---

## INTERMEDIATE

### 4. imsiddhant/MY-CCNA-Prep-1
- URL: https://github.com/imsiddhant/MY-CCNA-Prep-1 — 175 stars
- Description: 15 real `.pkt` labs built while the author prepared for/passed CCNA (July 2020).
- Labs: VLAN, Static/RIP/OSPF routing, IPv6 & floating routes, HSRP, TACACS+ AAA, WPA2-PSK WLAN, extended ACLs, GRE site-to-site VPN, NTP, EtherChannel, PVST spanning-tree, port security, WLC.
- Companion video: https://youtu.be/TsSCHq3rN0M
- Stage: intermediate. Maps to CCNA.

### 5. O2sa/CCNA-Labs
- URL: https://github.com/O2sa/CCNA-Labs — 41 stars
- Description: 19 real `.pkt` labs with topology diagrams + CLI command lists (`labs/`, `labs-summaries/`).
- Labs: switch/router base config, DHCP, standard/extended ACLs, static/overload NAT, CDP, Frame Relay WAN, IPv6 RIP, inter-VLAN routing (router-on-a-stick), EIGRP/OSPF/RIP, MAC-flood switch security, password recovery.
- Companion video: https://www.youtube.com/playlist?list=PLE451B5C4C5D5AA94 (Hussian Almalki, credited in README).
- Stage: intermediate. Maps to CCNA.

### 6. hegdepavankumar/eve-ng-labs
- URL: https://github.com/hegdepavankumar/eve-ng-labs — 164 stars
- Description: EVE-NG lab catalog with per-lab problem statements + downloadable topology zips (verified Lab 1: IPv4/IPv6 addressing; Lab 2: inter-VLAN routing with L3 switch).
- Why good: goes beyond CCNA into multi-vendor firewall labs (Cisco ASA/Firepower, Palo Alto, Checkpoint, FortiGate).
- Stage: intermediate → advanced. Maps to CCNA and partially CCNP.

---

## ADVANCED

### 7. hegdepavankumar/Cisco-Images-for-GNS3-and-EVE-NG
- URL: https://github.com/hegdepavankumar/Cisco-Images-for-GNS3-and-EVE-NG — 2,587 stars
- Description: Free vendor images (Cisco, Fortigate, Palo Alto, Sophos, more) for GNS3/EVE-NG.
- Why good: enabling resource — without device images, none of the lab repos above actually run.
- Stage: advanced (infrastructure enabler for all lab work).

### 8. srl-labs/containerlab
- URL: https://github.com/srl-labs/containerlab — 2,665 stars
- Description: Official container-based network lab orchestrator (declarative topology-as-code) — Arista, Cisco, Juniper, Nokia, FRR, etc.
- Why good: actively maintained (last push 2026-07-01). Official examples cover BGP, OSPF, EVPN, segment routing. Represents the NetDevOps direction CCNP Enterprise now weights (Automation & AI domain).
- Stage: advanced. Bridges toward CCNP Enterprise + network automation.

### 9. GNS3/gns3-gui + GNS3/gns3-server
- URLs: https://github.com/GNS3/gns3-gui (2,592 stars) / https://github.com/GNS3/gns3-server (1,004 stars)
- Description: official open-source GNS3 network simulator, GUI + backend.
- Why good: the actual simulator most CCNA/CCNP repos above run their labs on.
- Stage: advanced (tooling used throughout).

---

## CCNA / CCNP CERT-PREP

### 10. vaamonde/ccna-v7-200-301
- URL: https://github.com/vaamonde/ccna-v7-200-301 — 433 stars
- Description: Free full practical CCNA v7 200-301 lab course ("Bora para Prática").
- Verified: real `.pkt` project file (`00-Projeto-Cisco.pkt`), staged folders (`etapas/`, `packettracer/`, `rackcisco/`), companion YouTube playlist.
- Caveats: description says "REPOSITÓRIO CONGELADO" (frozen/archived); all content in **Portuguese**. Most complete CCNA lab course found; usable via translation, flagged clearly.
- Stage: cert-prep. Maps to CCNA 200-301.

### 11. frosteen/CCNP-350-401
- URL: https://github.com/frosteen/CCNP-350-401 — 29 stars
- Description: GNS3 labs (BGP, OSPF/EIGRP redistribution) + bundled CCNP ENCOR 350-401 / ENARSI 300-410 cert-guide PDFs.
- Stage: cert-prep. Maps to CCNP Enterprise (ENCOR 350-401).

### 12. bangmaple/CCNP-Routing
- URL: https://github.com/bangmaple/CCNP-Routing — 26 stars
- Description: EVE-NG advanced-routing labs.
- Verified labs: static routing, EIGRP features, OSPF overview/LSA types/area types/features, redistribution & route filtering, PBR suboptimal path, BGP, static-route troubleshooting.
- Stage: cert-prep. Maps to CCNP Enterprise concentration exam ENARSI 300-410 (advanced routing domain).

---

## CCNA → CCNP Enterprise: Verified Current Status (2026-07-03)

**Staging confirmed accurate.** CCNA remains Cisco's associate-level foundation, CCNP Enterprise remains the professional target; both live/current in 2026, no retirement signals. No formally enforced prerequisite (post-2020 restructure, still true), but Cisco's own guidance recommends CCNA (or 1-3yr experience) before CCNP Enterprise.

**CCNA 200-301 (current v1.1):**
- 120-min exam, $300 USD (two independent sources).
- Six domains: Network Fundamentals 20%, Network Access 20%, IP Connectivity 25%, IP Services 10%, Security Fundamentals 15%, Automation and Programmability 10%.
- Question count UNVERIFIED precisely (sources disagree 80-100 vs ~120; Cisco doesn't publish exact figure).
- v1.1 additions: generative/predictive AI concepts, STP Root Guard/Loop Guard/BPDU Filter, Terraform-based automation, shift toward OSPF emphasis.

**CCNP Enterprise = ENCOR (350-401, core) + one concentration exam (e.g. ENARSI 300-410).**

**ENCOR 350-401 — timing note:** transitioning versions right now. v1.1's last sit-date was 2026-03-18; **v1.2 became active 2026-03-19** (current as of today). Wireless material **removed** in v1.2. Specs (v1.2): 90-110 questions, 120 min, $400 USD + tax, pass band 750-850/1000. Domains: Infrastructure 30%, Security 20%, Automation & AI 15%, Architecture 15%, Network Assurance 10%, Virtualization 10%.

**ENARSI 300-410:** 90-min exam (sourced from a search snippet, not independently WebFetch-confirmed — cisco.com page returned JS-rendering error), covers advanced Layer 3 routing, VPN services, infrastructure security/services, infrastructure automation. Question count/cost UNVERIFIED. Other concentration exams (ENSDWI, ENSLD, ENWLSI) not verified this session — omitted rather than guessed.

**Access note:** Cisco's own cert pages (learningnetwork.cisco.com, cisco.com) returned 403/JS-loading errors under WebFetch. All Cisco-specific figures cross-verified against ≥1 third-party source (pynetlabs, theknowledgeacademy, cisconetsolutions, study-ccna.com).
