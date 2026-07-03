(function () {
  "use strict";

  const STAGE_ORDER = ["foundation", "intermediate", "advanced", "capstone", "cert_prep"];
  const STAGE_LABELS = {
    foundation: "Foundation",
    intermediate: "Intermediate",
    advanced: "Advanced",
    capstone: "Capstone / Mastery Projects",
    cert_prep: "Certification Prep",
  };

  const STORAGE_KEY = "all-in-one-course-progress";

  let DATA = null;
  let activeCategoryId = null;
  let activeRoute = "roadmap";

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  function moduleKey(categoryId, moduleTitle) {
    return categoryId + "::" + moduleTitle;
  }

  function isDone(progress, categoryId, moduleTitle) {
    return !!progress[moduleKey(categoryId, moduleTitle)];
  }

  function toggleDone(categoryId, moduleTitle) {
    const progress = loadProgress();
    const key = moduleKey(categoryId, moduleTitle);
    progress[key] = !progress[key];
    saveProgress(progress);
    render();
  }

  function categoryProgress(category) {
    const progress = loadProgress();
    const total = category.modules.length;
    const done = category.modules.filter((m) =>
      isDone(progress, category.id, m.title)
    ).length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function overallProgress() {
    const progress = loadProgress();
    let total = 0;
    let done = 0;
    DATA.categories.forEach((c) => {
      total += c.modules.length;
      done += c.modules.filter((m) => isDone(progress, c.id, m.title)).length;
    });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function categoryPhaseNumbers(categoryId) {
    return DATA.phases
      .filter((p) => p.tracks.some((t) => t.category_id === categoryId))
      .map((p) => p.number);
  }

  function categoryPhaseLabel(categoryId) {
    const nums = categoryPhaseNumbers(categoryId);
    return nums.length ? "Phase " + nums.join(", ") : "";
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        if (k === "class") node.className = attrs[k];
        else if (k.startsWith("on")) node.addEventListener(k.slice(2), attrs[k]);
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach((c) => {
      if (c) node.appendChild(c);
    });
    return node;
  }

  function text(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = content;
    return node;
  }

  function renderSidebar() {
    const list = document.getElementById("category-list");
    list.innerHTML = "";

    const roadmapLink = el(
      "a",
      {
        class: "category-link roadmap-link" + (activeRoute === "roadmap" ? " active" : ""),
        onclick: (e) => {
          e.preventDefault();
          location.hash = "roadmap";
        },
      },
      [text("span", "name", "Roadmap"), text("span", "cert", "The full sequenced path")]
    );
    list.appendChild(roadmapLink);

    DATA.categories.forEach((c) => {
      const prog = categoryProgress(c);
      const link = el(
        "a",
        {
          class: "category-link" + (c.id === activeCategoryId ? " active" : ""),
          onclick: (e) => {
            e.preventDefault();
            location.hash = c.id;
          },
        },
        [
          el("div", { class: "name-row" }, [
            text("span", "name", c.name),
            text("span", "phase-tag", categoryPhaseLabel(c.id)),
          ]),
          text("span", "cert", c.cert_target),
          el("div", { class: "mini-progress" }, [
            el("div", {
              class: "mini-progress-fill",
              style: "width:" + prog.pct + "%",
            }),
          ]),
        ]
      );
      list.appendChild(link);
    });

    const overall = overallProgress();
    document.getElementById("overall-progress-pct").textContent = overall.pct + "%";
    document.getElementById("overall-progress-fill").style.width = overall.pct + "%";
  }

  function renderModuleCard(category, mod, progress) {
    const done = isDone(progress, category.id, mod.title);

    const head = el("div", { class: "module-card-head" }, [
      text("h4", null, mod.title),
      text("span", "stars", "★ " + mod.stars.toLocaleString()),
    ]);

    const repoLink = el("div", null, [
      el("a", { href: mod.repo_url, target: "_blank", rel: "noopener" }, [
        document.createTextNode(mod.repo_url.replace("https://github.com/", "")),
      ]),
    ]);

    const desc = text("p", "desc", mod.description);
    const why = el("p", "why", [
      text("b", null, "Why: "),
      document.createTextNode(mod.why),
    ]);

    const labsBlock = el("div", { class: "labs" }, [
      text("div", "labs-title", "Hands-on labs / exercises:"),
      el(
        "ul",
        null,
        mod.labs.map((lab) =>
          el("li", null, [
            lab.path_or_url
              ? el("a", { href: lab.path_or_url, target: "_blank", rel: "noopener" }, [
                  document.createTextNode(lab.name),
                ])
              : document.createTextNode(lab.name),
          ])
        )
      ),
    ]);

    const badges =
      mod.cert_targets && mod.cert_targets.length
        ? el(
            "div",
            { class: "cert-badges" },
            mod.cert_targets.map((ct) => text("span", "cert-badge", ct))
          )
        : null;

    let video = null;
    if (mod.video_local_path && mod.video_local_files && mod.video_local_files.length) {
      const encodedDir = mod.video_local_path
        .split("/")
        .filter(Boolean)
        .map(encodeURIComponent)
        .join("/");
      video = el("div", { class: "video-link" }, [
        text(
          "div",
          "labs-title",
          "Local video" + (mod.video_local_files.length > 1 ? "s" : "") + " (downloaded):"
        ),
        el(
          "ul",
          null,
          mod.video_local_files.map((fname) =>
            el("li", null, [
              el(
                "a",
                { href: encodedDir + "/" + encodeURIComponent(fname), target: "_blank", rel: "noopener" },
                [document.createTextNode(fname)]
              ),
            ])
          )
        ),
      ]);
    } else if (mod.video_source_url) {
      video = el("div", { class: "video-link" }, [
        document.createTextNode("Video: "),
        el("a", { href: mod.video_source_url, target: "_blank", rel: "noopener" }, [
          document.createTextNode("companion video"),
        ]),
      ]);
    }

    const toggle = el(
      "label",
      { class: "done-toggle" },
      [
        el("input", {
          type: "checkbox",
          ...(done ? { checked: "checked" } : {}),
          onchange: () => toggleDone(category.id, mod.title),
        }),
        document.createTextNode("Done"),
      ]
    );

    const footRow = el("div", { class: "module-card-head" }, [desc.parentElement ? null : null]);

    const card = el("div", { class: "module-card" + (done ? " done" : "") }, [
      el("div", { class: "module-card-head" }, [head, toggle]),
      repoLink,
      desc,
      why,
      labsBlock,
      badges,
      video,
    ]);

    return card;
  }

  function breadcrumb(currentLabel) {
    return el("div", { class: "breadcrumb" }, [
      el(
        "a",
        {
          href: "#roadmap",
          onclick: (e) => {
            e.preventDefault();
            location.hash = "roadmap";
          },
        },
        [document.createTextNode("Roadmap")]
      ),
      document.createTextNode(" / " + currentLabel),
    ]);
  }

  function renderCategory(category) {
    const header = document.getElementById("category-header");
    header.innerHTML = "";
    header.appendChild(breadcrumb(category.name));
    header.appendChild(text("h2", null, category.name));
    const badgeRow = el("div", { class: "badge-row" }, [
      text("span", "cert-target", "Target: " + category.cert_target),
      text("span", "phase-badge", categoryPhaseLabel(category.id)),
    ]);
    header.appendChild(badgeRow);
    if (category.cert_note) {
      header.appendChild(text("p", "cert-note", category.cert_note));
    }

    const stagesEl = document.getElementById("stages");
    stagesEl.innerHTML = "";

    const progress = loadProgress();
    const byStage = {};
    category.modules.forEach((m) => {
      if (!byStage[m.stage]) byStage[m.stage] = [];
      byStage[m.stage].push(m);
    });

    const presentStages = STAGE_ORDER.filter((s) => byStage[s] && byStage[s].length);
    const quickNav = el(
      "nav",
      { class: "stage-quick-nav" },
      presentStages.map((stageKey) =>
        el(
          "a",
          {
            href: "#" + category.id,
            onclick: (e) => {
              e.preventDefault();
              const target = document.getElementById("stage-" + stageKey);
              if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
            },
          },
          [document.createTextNode(STAGE_LABELS[stageKey] || stageKey)]
        )
      )
    );
    stagesEl.appendChild(quickNav);

    presentStages.forEach((stageKey) => {
      const mods = byStage[stageKey];
      const section = el("div", { class: "stage-section", id: "stage-" + stageKey }, [
        text("h3", null, STAGE_LABELS[stageKey] || stageKey),
      ]);
      const intro = category.stage_intro && category.stage_intro[stageKey];
      if (intro) section.appendChild(text("p", "stage-intro", intro));
      mods.forEach((m) => section.appendChild(renderModuleCard(category, m, progress)));
      stagesEl.appendChild(section);
    });

    document.getElementById("footer-meta").textContent =
      "Curriculum generated " + DATA.generated + " — data.json is the single source of truth for content.";
  }

  function renderRoadmap() {
    const header = document.getElementById("category-header");
    header.innerHTML = "";
    header.appendChild(text("h2", null, "Roadmap"));
    header.appendChild(
      text(
        "p",
        "cert-note",
        "The full sequenced path, phase by phase. Categories run one after another, not all at once — each phase leans on skills built in the one before it."
      )
    );

    const stagesEl = document.getElementById("stages");
    stagesEl.innerHTML = "";

    DATA.phases.forEach((phase) => {
      const card = el("div", { class: "phase-card" }, [
        el("div", { class: "phase-card-head" }, [
          text("span", "phase-number", "Phase " + phase.number),
          text("span", "phase-weeks", phase.weeks),
        ]),
        text("h3", null, phase.name),
        text("p", "phase-goal", phase.goal),
      ]);

      if (phase.tracks && phase.tracks.length) {
        const trackList = el(
          "div",
          { class: "phase-tracks" },
          phase.tracks.map((t) => {
            const cat = DATA.categories.find((c) => c.id === t.category_id);
            if (!cat) return null;
            const stageLabels = t.stages.map((s) => STAGE_LABELS[s] || s).join(", ");
            return el("div", { class: "phase-track" }, [
              el(
                "a",
                {
                  class: "phase-track-link",
                  href: "#" + cat.id,
                  onclick: (e) => {
                    e.preventDefault();
                    location.hash = cat.id;
                  },
                },
                [document.createTextNode(cat.name + " →")]
              ),
              text("span", "phase-track-stages", stageLabels),
            ]);
          })
        );
        card.appendChild(trackList);
      }

      if (phase.capstone_brief) {
        card.appendChild(
          el("div", { class: "capstone-brief" }, [
            text("div", "labs-title", "Capstone project:"),
            text("p", null, phase.capstone_brief),
          ])
        );
      }

      stagesEl.appendChild(card);
    });

    document.getElementById("footer-meta").textContent =
      "Curriculum generated " + DATA.generated + " — data.json is the single source of truth for content.";
  }

  function currentRouteFromHash() {
    const hash = location.hash.replace("#", "");
    if (!hash || hash === "roadmap") return "roadmap";
    if (DATA.categories.find((c) => c.id === hash)) return hash;
    return "roadmap";
  }

  function render() {
    activeRoute = currentRouteFromHash();
    activeCategoryId = activeRoute === "roadmap" ? null : activeRoute;
    renderSidebar();
    if (activeRoute === "roadmap") {
      renderRoadmap();
    } else {
      const category = DATA.categories.find((c) => c.id === activeCategoryId);
      renderCategory(category);
    }
  }

  window.addEventListener("hashchange", render);

  fetch("data.json")
    .then((r) => r.json())
    .then((data) => {
      DATA = data;
      render();
    })
    .catch((err) => {
      document.getElementById("main").innerHTML =
        "<p style='color:#d9a441'>Failed to load data.json — if you opened this file directly (file://), some browsers block local fetch(). Run <code>python -m http.server</code> in this folder and open http://localhost:8000 instead.</p>";
      console.error(err);
    });
})();
