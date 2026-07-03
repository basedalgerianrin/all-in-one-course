# Full-Stack Web Development — Verified GitHub Learning Path (2026-07-02/03)

All star counts/metadata pulled live via `gh api` or WebSearch. Flagged items marked UNVERIFIED where a claim couldn't be confirmed live.

---

## FOUNDATION

### 1. freeCodeCamp/freeCodeCamp
- URL: https://github.com/freeCodeCamp/freeCodeCamp
- Stars: 450,922 (live) | Last push: 2026-07-02
- Description: "freeCodeCamp.org's open-source codebase and curriculum. Learn math, programming, and computer science for free."
- Why quality: actual interactive challenge engine + curriculum (thousands of real coding challenges with auto-graded tests), HTML/CSS/JS through backend/DB/APIs, ending in real certifications.
- Labs: `curriculum/challenges/english/blocks/<block>/` (individual challenges), `curriculum/challenges/english/certifications/` (full cert projects)
- Companion video: freeCodeCamp YouTube channel mirrors much of the curriculum (large back-catalog; 1:1 lesson mapping UNVERIFIED).
- Stage: Foundation. No formal cert, but own free certifications (Responsive Web Design, JS Algorithms, Back End Dev/APIs) are respected portfolio signals.

### 2. microsoft/Web-Dev-For-Beginners
- URL: https://github.com/microsoft/Web-Dev-For-Beginners
- Stars: 95,950 | Last push: 2026-06-30
- Description: "24 Lessons, 12 Weeks, Get Started as a Web Developer"
- Why quality: each of 24 lessons has pre-lecture quiz, written lesson, real coding assignment, post-lecture quiz (48 quizzes total, `quiz-app/`). Projects: terrarium app, browser extension, space game.
- Companion video: recommends Microsoft Learn modules; no single dedicated YouTube playlist confirmed — UNVERIFIED.
- Stage: Foundation.

### 3. wesbos/JavaScript30
- URL: https://github.com/wesbos/JavaScript30
- Stars: 29,189 | Last push: 2026-06-01
- Description: "30 Day Vanilla JS Challenge"
- Why quality: 30 real, individually buildable mini-projects (starter+solution in repo), forces DOM/JS fluency with zero frameworks.
- Companion video: https://www.youtube.com/playlist?list=PLu8EoSxDXHP6CGK4YVJhL_VWetA865GOH (confirmed live, closed-captioned)
- Stage: Foundation → bridges Intermediate.

---

## INTERMEDIATE

### 4. TheOdinProject/curriculum
- URL: https://github.com/TheOdinProject/curriculum
- Stars: 12,734 | Last push: 2026-07-02
- Description: "The open curriculum for learning web development"
- Why quality: real project-based path. Verified folders: `foundations/`, `intermediate_html_css/`, `advanced_html_css/`, `javascript/`, `react/`, `nodeJS/`, `databases/`, `ruby/`, `ruby_on_rails/`, `getting_hired/`. Each lesson ends in a real deployed project.
- Companion video: none official; links external free videos per-lesson — UNVERIFIED as unified companion.
- Stage: Intermediate.

### 5. fullstack-hy2020/fullstack-hy2020.github.io (Full Stack Open, University of Helsinki)
- URL: source repo at fullstack-hy2020/fullstack-hy2020.github.io / course at fullstackopen.com
- Stars: 2,179 (source repo — course itself very well-regarded per live search)
- Why quality: rigorous, actively updated (2026) modern stack — React, Redux, Node/Express, MongoDB, GraphQL, TypeScript, testing, CI/CD, Docker. Real graded exercises via students' own GitHub repos w/ plagiarism detection; free Univ. of Helsinki ECTS credit option confirmed live.
- Labs: exercises embedded in each numbered "part" (0-11); students build a full app (Bloglist) incrementally.
- Stage: Intermediate → Advanced (parts 3+ get advanced fast: GraphQL, TypeScript, CI/CD).

### 6. AlisdairO/pgexercises
- URL: https://github.com/AlisdairO/pgexercises — 425 stars | Last push: 2026-06-30
- Description: "PostgreSQL Exercises web site code"
- Why included despite modest stars: actual source of pgexercises.com, confirmed live as an 80+ exercise SQL/Postgres set (SELECT/WHERE → JOINs → aggregations → window/recursive queries). No higher-star equivalent with comparable graded-SQL-lab depth was found.
- Stage: Intermediate (databases).

---

## ADVANCED

### 7. realworld-apps/realworld (formerly gothinkster/realworld — org transferred, same project)
- URL: https://github.com/realworld-apps/realworld (old gothinkster/realworld URL redirects here)
- Stars: 83,695 | Last push: 2026-06-15
- Description: "Exemplary fullstack Medium.com clone powered by React, Angular, Node, Django, and many more"
- Why quality: shared real API spec (`specs/`) implemented in dozens of independent frontend/backend codebases across every major framework — study production-realistic patterns (auth, pagination, nested comments, likes), build your own against a common contract.
- Stage: Advanced.

### 8. jonasschmedtmann/complete-node-bootcamp
- URL: https://github.com/jonasschmedtmann/complete-node-bootcamp — 3,538 stars | Last push: 2024-11-08
- Description: "Starter files, final projects and FAQ for my Complete Node.js Bootcamp"
- Why quality: real starter+final code for a production-style REST API (auth/JWT, MongoDB, security hardening, error handling, email, payments). Free repo usable standalone as hands-on labs.
- Stage: Advanced (backend).

### 9. hiteshchoudhary/chai-backend + hiteshchoudhary/chai-aur-react
- URLs: chai-backend (8,235 stars) / chai-aur-react (12,850 stars) | Last push: both 2024-08-18
- Why quality: current-pattern code (JWT auth, file uploads/Cloudinary, MongoDB aggregation pipelines for backend; hooks/context/modern React patterns for frontend), paired with a large free YouTube series ("Chai aur Code").
- Stage: Advanced.

### 10. prakhar1989/docker-curriculum
- URL: https://github.com/prakhar1989/docker-curriculum — 6,063 stars | Last push: 2026-06-28
- Description: "A comprehensive tutorial on getting started with Docker!"
- Why quality: hands-on — containerizing and deploying a real Flask app with actual commands, not just concept explanation.
- Stage: Advanced → bridges Cert-Prep (deployment).

---

## CERT-PREP / PROFESSIONAL / DEPLOYMENT

### 11. docker/awesome-compose
- URL: https://github.com/docker/awesome-compose — 45,730 stars | Last push: 2026-07-01
- Description: "Awesome Docker Compose samples"
- Why quality: real, runnable multi-container stacks (framework + DB + reverse-proxy combos) — practices the deployment/containerization domain tested in AWS Certified Developer – Associate.
- Stage: Cert-Prep/Professional. Maps to: AWS Certified Developer – Associate (deployment domain).

**On AWS-specific GitHub cert-prep repos:** no high-star, free, hands-on lab set exists for AWS Certified Developer – Associate. Best hits: `ACloudGuru-Resources/course-aws-certified-developer-associate` (222 stars), `MinhHungPhan/aws-hands-on-labs` (37 stars), `PacktPublishing/...AWS-Certified-Developer-Associate-Certification` (12 stars) — all niche/low-traction. **Conclusion: real hands-on AWS cert prep lives on AWS Skill Builder + paid courses (A Cloud Guru, Udemy), not open-source GitHub labs.**

---

## Certification Research Findings (live, 2026-07)

**Correction confirmed: no single dominant, universally respected full-stack cert exists in 2026** — fragmented landscape:

- **AWS Certified Developer – Associate**: real, carries weight for AWS-deploying developers specifically (SDK/deployment/serverless/CI-CD), not "full-stack" broadly. 2026 data (ZipRecruiter): ~$82,200 US median salary for holders, ~27% average salary uplift industry-wide. Respected but a cloud/deployment credential riding alongside full-stack skill, not a substitute.
- **Meta's Professional Certificates** (Front-End/Back-End Developer, via Coursera): strongest brand-name signal among certificate-style options, hands-on within course, Meta's React authorship lends credibility. Caution: newer, less embedded in actual hiring workflows than they appear — help you get looked at, not hired outright.
- Other credible-non-dominant options: IBM Full-Stack Software Developer Professional Certificate, Microsoft Full-Stack Developer Professional Certificate.
- Recurring theme: **portfolio/project mastery is still the real bar** — hiring managers spend "about 30 seconds" on a resume before pivoting to portfolio/GitHub; 87.4% of employers (cited 2024 NACE survey) accept online certs as *screening* credentials for entry-level roles, not replacements for demonstrated project work.

**Recommendation:** treat AWS Certified Developer – Associate as the legitimate "if you want one" cert (paired with `docker/awesome-compose` + `prakhar1989/docker-curriculum`), keep Meta's Professional Certificate as optional brand-signal add-on, but make the terminal deliverable a **built, deployed, portfolio-quality project** (e.g. a from-scratch RealWorld implementation).

---

### Flagged oddity (informational, not acted on)
While verifying `kamranahmedse/developer-roadmap` (~359k stars), the GitHub API resolved it live to **`nilbuild/developer-roadmap`** — the `kamranahmedse` account now 404s via the Users API. Old URLs still redirect, commit history/star count continuous, `updated_at` current — looks like a benign username rename, not a hijack, but flagged since intent wasn't independently confirmed. Not included in the curriculum regardless (roadmap.sh is a curated link/roadmap site, not a hands-on lab repo — excluded on criteria alone).
