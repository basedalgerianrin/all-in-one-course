# All-in-One Course

A self-hosted study curriculum combining curated, high-quality open-source resources across 7 tracks — Full-Stack Web Dev, Rust, Python, Cybersecurity & Pentesting, Linux, Networking, and AI/ML — sequenced into one 7-phase roadmap instead of 7 independent courses.

Targets real professional certifications: OSCP, RHCSA/RHCE, CCNA → CCNP, PCAP → PCPP, AWS ML Engineer Associate, Google Professional ML Engineer.

## Running it locally

No build step, no dependencies. From this directory:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Progress is tracked in your browser's localStorage, so it stays private to your machine.

## What's here

- `index.html` / `app.js` / `styles.css` — the static site (hash-routed, no framework).
- `data.json` — every module: source repo, why it's included, hands-on labs, certification mapping, and its place in the 7-phase roadmap.
- `research/` — the per-category research notes used to curate the module list.

## Note on videos

The site supports linking local companion videos per module (`videos/` symlink), but that folder isn't included in this repo — it's a local download cache, not source content. The site works fully without it; video links just won't resolve unless you populate your own `videos/` directory matching the paths in `data.json`.
