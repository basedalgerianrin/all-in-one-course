# Rust Module Track — Verified GitHub Repos (Beginner → Mastery)

All star counts, descriptions, and paths below were pulled live via `gh` CLI / WebSearch on 2026-07-02/03. No entry is from training-data memory.

---

## FOUNDATION

### 1. rust-lang/rustlings
- URL: https://github.com/rust-lang/rustlings
- Stars: 63,420 (verified live)
- Description: "Small exercises to get you used to reading and writing Rust code"
- Why high quality: official `rust-lang` org repo, actively pushed (last push 2026-06-23), the de facto standard first-touch exercise set
- Labs: `exercises/` — 20 topic dirs verified live (`00_intro`, `01_variables`, `02_functions`, `03_if`, `04_primitive_types`, `05_vecs`, `06_move_semantics`, `07_structs`, `08_enums`, `09_strings`, `10_modules`, `11_hashmaps`, `12_options`, `13_error_handling`, `14_generics`, `15_traits`, `16_lifetimes`, `17_tests`, `18_iterators`, `19_smart_pointers`) — each has broken code + a `bin`/watch-mode compiler-error-driven fix loop, not readme theory
- Companion video: "Let's Get Rusty" — Rustlings walkthrough playlist, https://www.youtube.com/playlist?list=PLauX9TuJ8sfyaLPZ1udS3zS_V9YXdsbtc

### 2. rust-lang/book
- URL: https://github.com/rust-lang/book
- Stars: 17,981 (verified live)
- Description: "The Rust Programming Language" (official book source, mdbook)
- Why high quality: canonical official-org text, pushed 2026-06-30; pair with rustlings for hands-on reinforcement of each chapter
- Labs: end-of-chapter projects (guessing game, CLI grep clone, multithreaded web server) built into the book text itself
- Companion: none official, but is the reference text for nearly every other repo below

### 3. google/comprehensive-rust
- URL: https://github.com/google/comprehensive-rust
- Stars: 33,206 (verified live)
- Description: "This is the Rust course used by the Android team at Google. It provides you the material to quickly teach Rust."
- Why high quality: production training material Google actually uses internally for engineer onboarding; actively maintained (pushed 2026-07-01), translated into multiple languages
- Labs: real per-chapter exercise files confirmed live, e.g. `src/iterators/exercise.md` + `exercise.rs` + `solution.md`; also dedicated `src/exercises/bare-metal` and `src/exercises/chromium` for specialized tracks
- Companion: none found tied specifically to this repo

---

## INTERMEDIATE

### 4. rust-lang/rust-by-example
- URL: https://github.com/rust-lang/rust-by-example
- Stars: 8,027 (verified live)
- Description: "Learn Rust with examples (Live code editor included)"
- Why high quality: official org repo, runnable-in-browser examples for every language feature
- Labs: live in-page runnable code snippets per topic (ownership, traits, generics, error handling, std lib)
- Companion: none found

### 5. sunface/rust-by-practice
- URL: https://github.com/sunface/rust-by-practice
- Stars: 14,628 (verified live)
- Description: "Learning Rust By Practice, narrowing the gap between beginner and skilled-dev through challenging examples, exercises and projects"
- Why high quality: purpose-built as the exercise companion to `sunface/rust-course` book (30,582 stars, verified); pushed 2026-03-19
- Labs: `practices/` dir (exercise prompts) + `solutions/` dir (verified live)
- Companion: none official found tied to this specific repo

### 6. TheAlgorithms/Rust
- URL: https://github.com/TheAlgorithms/Rust
- Stars: 25,895 (verified live)
- Description: "All Algorithms implemented in Rust"
- Why high quality: forces intermediate learners to implement real data structures/algorithms in idiomatic Rust; pushed 2026-06-28
- Labs: `src/` organized by algorithm category — each file is a self-contained implementation + unit tests to extend/fix
- Companion: none found

---

## ADVANCED

### 7. tokio-rs/tokio
- URL: https://github.com/tokio-rs/tokio
- Stars: 32,430 (verified live)
- Description: "A runtime for writing reliable asynchronous applications with Rust."
- Why high quality: industry-standard async runtime; virtually every production async Rust service depends on it
- Labs: official step-by-step tutorial at https://tokio.rs/tokio/tutorial (verified live), builds a real client/server incrementally
- Companion: https://tokio.rs/tokio/tutorial (official, hands-on)

### 8. tokio-rs/mini-redis
- URL: https://github.com/tokio-rs/mini-redis
- Stars: 4,717 (verified live)
- Description: "Incomplete Redis client and server implementation using Tokio - for learning purposes only"
- Why high quality: official Tokio team's own "build-your-own-X" project — real async TCP server/client
- Labs: `src/` verified live — `server.rs`, `connection.rs`, `db.rs`, `frame.rs`, `parse.rs`, `shutdown.rs`, plus `clients/`, `cmd/`, `bin/`
- Companion: official walkthrough at https://tokio.rs/tokio/tutorial/setup (verified live)

### 9. ratatui/ratatui
- URL: https://github.com/ratatui/ratatui (moved from `ratatui-org/ratatui`, both resolve to same repo, verified)
- Stars: 21,361 (verified live)
- Description: "A Rust crate for cooking up terminal user interfaces (TUIs)"
- Why high quality: dominant Rust TUI framework (successor to tui-rs), actively pushed 2026-07-02
- Labs: `examples/` dir verified live with `apps/` and `concepts/` subdirs — full runnable demo TUI applications
- Companion: none official found bundled in-repo

### 10. rust-embedded/discovery
- URL: https://github.com/rust-embedded/discovery
- Stars: 1,598 (verified live)
- Description: "Discover the world of microcontrollers through Rust!"
- Why high quality: official rust-embedded working-group book, hands-on with real hardware (STM32 discovery board)
- Labs: book chapters each end in a flashable exercise on physical hardware
- Companion: none found

---

## MASTERY / CAPSTONE

### 11. phil-opp/blog_os
- URL: https://github.com/phil-opp/blog_os
- Stars: 17,544 (verified live)
- Description: "Writing an OS in Rust"
- Why high quality: best-known "write your own kernel in Rust" project — VGA text buffers, interrupts, paging, heap allocation, async/await in a no_std kernel
- Labs: git branches ARE the labs — `post-01` through `post-12` plus sub-branches, each a checkpoint building from the corresponding blog post
- Companion: companion blog series at https://os.phil-opp.com (referenced by branch naming, not independently WebFetch-verified)

### 12. BurntSushi/ripgrep
- URL: https://github.com/BurntSushi/ripgrep
- Stars: 65,711 (verified live)
- Description: "ripgrep recursively searches directories for a regex pattern while respecting your gitignore"
- Why high quality: real, widely-shipped production CLI tool (VS Code, many Linux distros), authored by leading Rust systems author
- Labs: none formal — capstone means "read the source, then build your own CLI tool of similar scope" (pair with `rust-cli/book`, 1,038 stars verified live)
- Companion: none found

### 13. wasm-bindgen/wasm-pack (WASM capstone option)
- URL: https://github.com/wasm-bindgen/wasm-pack (`rustwasm/wasm-pack` redirects here, verified live)
- Stars: 7,224 (verified live)
- Description: "your favorite rust -> wasm workflow tool"
- Why high quality: standard tool for shipping Rust to the browser; pairs with the Rust-and-WebAssembly book (archived but usable, `rustwasm/book`, 1,831 stars verified) for a guided "Game of Life in WASM" capstone
- Labs: book walks through a full project (Conway's Game of Life compiled to WASM, rendered in-browser)
- Companion: none additional found

---

## Certification Research Findings

Plan's assumption — **no industry-standard Rust certification** — is mostly correct, with one nuance:

- The **Rust Foundation launched "Rust Foundation Trusted Training" (RFTT) in June 2026** (verified via WebSearch, thenewstack.io coverage) — founding cohort of five training providers (Mainmatter, Integer 32, Wyliodrin, Doulos, Ferrous Systems). This accredits **training providers/courses**, NOT individual developers via an exam. Not a personal credential, gated mostly to Rust Foundation member orgs.
- Linux Foundation offers paid courses (LFEL1002, LFD480); edX has an "AI + Rust Programming Professional Certificate" — commercial training certificates, not broadly recognized employer-standard credentials (not comparable to CCNA/AWS/OSCP).

**Conclusion: plan stands as-is.** No individual Rust certification exam exists with broad industry recognition. Target = hands-on mastery via real projects: rustlings → book → mini-redis/tokio → ripgrep-scale reading → OS or WASM capstone.
