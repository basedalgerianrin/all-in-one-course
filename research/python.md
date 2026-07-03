# Python Module Track — Verified GitHub Repos (2026-07-02/03)

All star counts/metadata pulled live via `gh api repos/<owner>/<repo>` or WebSearch/WebFetch, dated 2026-07-02/03. Unverified claims explicitly marked.

---

## FOUNDATION

### 1. Asabeneh/30-Days-Of-Python
- URL: https://github.com/Asabeneh/30-Days-Of-Python
- Stars: 67,100 (live) | Last push: April 2026
- Description: "The 30 Days of Python programming challenge is a step-by-step guide to learn the Python programming language in 30 days."
- Why quality: Every day folder (`01_Day_Introduction/`, `05_Day_Lists/`, `11_Day_Functions/`, etc.) has a lesson + graded Exercise Level 1 & Level 2 sets + starter `.py` files (verified e.g. `01_Day_Introduction/helloworld.py`).
- Video companion: https://www.youtube.com/channel/UC7PNRuno1rzYPb1xLa4yktw
- Stage: Foundation | Maps to: PCEP/early PCAP (syntax, data types, control flow, functions)

### 2. zhiwehu/Python-programming-exercises
- URL: https://github.com/zhiwehu/Python-programming-exercises
- Stars: 29,338 (live) | Last push: April 2026
- Description: "100+ Python challenging programming exercises"
- Why quality: Classic drill-style problem bank, easy→difficult, still receiving pushes.
- Caveat: problems are `.md`/`.txt` statements, not pre-scaffolded stub/test files — write from scratch, not test-harness-driven.
- Stage: Foundation→Intermediate bridge | Maps to: PCAP-style short coding problems

---

## INTERMEDIATE

### 3. jackfrued/Python-100-Days
- URL: https://github.com/jackfrued/Python-100-Days
- Stars: 183,864 (live) | Last push: April 2026
- Description: "Python - 100天从新手到大师" ("Python — 100 Days from Novice to Master")
- Why quality: Real day-folders (`Day01-20` ... `Day91-100`) progressing syntax → OOP → web dev (Flask/Django) → databases → data science/ML.
- **⚠️ Caveat: primary content is in Chinese** (confirmed via `Python学习资源汇总.md`, `公开课`, `番外篇`). Code is readable, lesson prose is not English — needs a translation pass or use for code/project prompts only if English-only is required.
- Video: possible `公开课` (public course) content exists but no verified English playlist — UNVERIFIED.
- Stage: Intermediate→Advanced bridge | Maps to: PCAP (OOP, modules), early PCPP (file/network)

### 4. realpython/materials
- URL: https://github.com/realpython/materials
- Stars: 5,181 (live) | Last push: 2026-07-02 (same-day as research)
- Description: "Bonus materials, exercises, and example projects for our Python tutorials"
- Why quality: Official Real Python companion repo, each subfolder pairs with a published tutorial — real runnable projects.
- Video: Real Python also runs paid video courses on realpython.com tied to many tutorials (not individually link-verified).
- Stage: Intermediate | Maps to: PCAP (strings = 18%, OOP = 34% of exam)

### 5. exercism/python
- URL: https://github.com/exercism/python
- Stars: 2,437 (live) | Last push: 2026-07-01
- Description: "Exercism exercises in Python."
- Why quality: Mentor-reviewed, test-driven-development platform. Verified `exercises/concept/`, `exercises/practice/`, `exercises/shared/` — each ships stub + solution template + pytest tests.
- Stage: Intermediate, doubles as cert-prep drilling (free via exercism.org CLI) | Maps to: OOP, exceptions, string processing (PCAP overlap)

---

## ADVANCED

### 6. TheAlgorithms/Python
- URL: https://github.com/TheAlgorithms/Python
- Stars: 222,381 (live) | Last push: 2026-06-19
- Description: "All Algorithms implemented in Python"
- Why quality: #16 all-language star rank per star-history.com. 45+ categorized topic dirs (`data_structures/`, `dynamic_programming/`, `sorts/`, `searches/`, `graphs/`, `machine_learning/`, `strings/`, `networking_flow/`, etc.), each file self-contained/testable.
- Stage: Advanced (algorithms/DS mastery, interview-prep-grade) | Not cert-specific but builds CS fundamentals PCPP assumes

### 7. faif/python-patterns
- URL: https://github.com/faif/python-patterns
- Stars: 42,834 (live) | Last push: March 2026
- Description: "A collection of design patterns/idioms in Python"
- Why quality: Real `tests/` dir — every pattern example CI-tested, not just prose.
- Stage: Advanced | Maps to: PCPP1 "Advanced OOP" (35% weight — decorators, ABCs, composition, metaclasses)

### 8. cosmicpython/book ("Architecture Patterns with Python")
- URL: https://github.com/cosmicpython/book
- Stars: 3,828 (live) | Last push: Sept 2025
- Description: companion repo to Percival & Gregory's O'Reilly book *Architecture Patterns with Python*
- Why quality: Free full book text + code. Chapters (`chapter_01_domain_model.asciidoc` ... `chapter_13_dependency_injection.asciidoc`) each map to a git-branch-based hands-on exercise, with tooling (`reset-exercise-branches.py`, `update-exercise-branch.py`) built specifically for doing the exercises chapter-by-chapter — unusually rigorous lab structure for a book repo.
- Companion: free web version at cosmicpython.com; a Test & Code podcast episode with Percival exists — no confirmed video companion (UNVERIFIED).
- Stage: Advanced (software architecture, TDD, DDD, event-driven design — genuinely professional-tier) | Beyond PCPP1 scope — bridges cert study into real professional practice

### 9. ArjanCodes/examples
- URL: https://github.com/ArjanCodes/examples
- Stars: 1,207 (live) | Last push: 2026-07-01
- Description: "All the code examples I use in my videos"
- Why quality: Backing YouTube channel confirmed at 173,790 subscribers, weekly uploads. Repo organized by year (`2022/`...`2026/`), stays in lockstep with new videos.
- Video: https://www.youtube.com/@ArjanCodes
- Stage: Advanced | Maps to: modern/professional Python practice (typing, DI, clean architecture) — "beyond the badge" material

### 10. practical-tutorials/project-based-learning
- URL: https://github.com/practical-tutorials/project-based-learning
- Stars: 271,859 (live) | Last direct push: Aug 2024 (slower-moving, linked tutorials independently maintained)
- Description: "Curated list of project-based tutorials"
- Caveat: it's an index/README of links, not a self-contained lab repo — use for the portfolio-project stage, not as a standalone exercise set.
- Stage: Advanced / portfolio-building

---

## CERT-PREP

**Honest finding:** no high-star, actively-maintained, dedicated PCAP/PCPP practice-lab repo exists. Checked candidates all too small: `jeronimoagullo/Python-Certification-toolkit-PCEP-PCAP-PCPP` (7 stars), `BCutkelvin/PCAP-Preperation` (29 stars), an unnamed 0-star repo — all rejected as core resources.

Cert-prep stage built from repos already listed, mapped onto exam sections:
- **PCAP prep** → `exercism/python` (#5) + `realpython/materials` (#4) + `zhiwehu/Python-programming-exercises` (#2)
- **PCPP1 prep** → `faif/python-patterns` (#7) + `talkpython/async-techniques-python-course` (#11 below)
- **Official study path (non-GitHub):** Python Institute's free Edube interactive courses (edube.org) map 1:1 to PCAP-31-03 and PCPP-32-101 syllabi — canonical prep source, should be the spine of the cert-prep module.

### 11. talkpython/async-techniques-python-course (supplementary)
- URL: https://github.com/talkpython/async-techniques-python-course
- Stars: 480 (live, modest — flagged honestly)
- Description: "Async Techniques and Examples in Python Course"
- Why included: backing org is Talk Python Training (Michael Kennedy), established professional Python education brand. Covers threading, multiprocessing, asyncio, Cython parallelism.
- Course page: https://training.talkpython.fm/courses/details/async-in-python-with-threading-and-multiprocessing
- Stage: Cert-prep/Advanced | Maps to: PCPP1 "Network Programming" (18%)

---

## Certification Research Findings (verified 2026-07-02)

PCAP and PCPP still exist and remain the most relevant standalone Python certs (confirmed via pythoninstitute.org):

1. **PCAP-31-03** (current active): 40 items, 5 weighted sections — Modules & Packages (12%), Exceptions (14%), Strings (18%), **OOP (34% — dominant)**, List Comprehensions/Lambdas/Closures/I/O (22%). Pass bar: ≥70% cumulative avg across blocks.
2. **PCPP1 (PCPP-32-101)**: 45 items, 5 sections — Advanced OOP (35%), Coding Conventions/PEP8 (12%), GUI Programming (20%), Network Programming (18%), File Processing/Env Communication (15%).
3. **⚠️ Time-sensitive planning fact:** current-version exams (PCEP-30-02, PCAP-31-03, PCPP-32-101) **retire 2026-08-31**. Replacement versions (e.g. PCAP-31-04) are rolling in and will carry **expiration periods for the first time** (PCEP: 8yr, PCAP: 7yr, PCPP1: 7yr per one source / 5yr per another — figures conflict, **UNVERIFIED, re-check pythoninstitute.org before enrollment**). Currently-active versions passed before 2026-08-31 remain **permanently valid, no expiration**. If the course timeline has the user sitting PCAP/PCPP before end of August 2026, they should sit the current non-expiring versions.
4. No better-respected general-purpose Python cert has displaced PCAP/PCPP — Dataquest's 2026 roundup and other sources still treat PCAP as the most recognized standalone Python cert, consistent with the plan's original thesis that portfolio work (repos #6-10) carries equal/greater weight than the badge.

**Action item for synthesis stage:** note the Aug 31 2026 cutoff explicitly in the course timeline; re-verify the exact PCPP1 new-version expiry figure before final publication.
