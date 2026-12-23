(function () {
  "use strict";

  const THEME_KEY = "linkedin_portfolio_theme_v1";
  const GITHUB_CACHE_KEY = "gh_public_repos_cache_v1";
  const GITHUB_USERNAME = "MeetPidhadiya008";

  const baseData = cloneData(window.PORTFOLIO_DATA || {});
  const currentData = cloneData(baseData);

  const filterState = {
    category: "All",
    featuredOnly: false,
    search: ""
  };

  let serverAvailable = false;
  let activeModalProject = null;
  const readmeCache = new Map();

  function cloneData(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function sanitizeUrl(url, fallback = "#") {
    if (!url || typeof url !== "string") return fallback;
    const trimmed = url.trim();
    if (!trimmed) return fallback;
    if (
      trimmed.startsWith("#") ||
      trimmed.startsWith("assets/") ||
      trimmed.startsWith("./") ||
      (trimmed.startsWith("/") && !trimmed.startsWith("//"))
    ) {
      return trimmed;
    }
    try {
      const parsed = new URL(trimmed);
      if (
        parsed.protocol === "http:" ||
        parsed.protocol === "https:" ||
        parsed.protocol === "mailto:" ||
        parsed.protocol === "tel:"
      ) {
        return trimmed;
      }
    } catch (_) {
      return fallback;
    }
    return fallback;
  }

  function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function showToast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = createEl("div", "toast", message);
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2800);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      showToast(successMsg || "Copied to clipboard");
    } catch (_) {
      showToast("Copy failed — select and copy manually");
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const defaultTheme = (currentData.meta && currentData.meta.themeDefault) || "dark";
    const theme = saved === "light" || saved === "dark" ? saved : defaultTheme;
    document.documentElement.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    showToast(next === "dark" ? "Switched to Dark Theme" : "Switched to Light Theme");
  }

  function computeInitials(name, explicitInitials) {
    if (explicitInitials && explicitInitials.trim()) return explicitInitials.trim().slice(0, 3).toUpperCase();
    const parts = (name || "MP").trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function setText(id, value) {
    const node = document.getElementById(id);
    if (node) node.textContent = value || "";
  }

  function setLink(id, url) {
    const node = document.getElementById(id);
    if (!node) return;
    const safe = sanitizeUrl(url, "#contact");
    node.setAttribute("href", safe);
    if (safe.startsWith("#")) {
      node.removeAttribute("target");
      node.removeAttribute("rel");
    } else {
      node.setAttribute("target", "_blank");
      node.setAttribute("rel", "noopener noreferrer");
    }
  }

  function formatHandle(url, fallback) {
    if (!url) return fallback;
    try {
      const parsed = new URL(url);
      const clean = parsed.pathname.replace(/\/+$/, "");
      return clean && clean !== "/" ? `${parsed.hostname.replace(/^www\./, "")}${clean}` : parsed.hostname;
    } catch (_) {
      return fallback;
    }
  }

  function renderProfile() {
    const p = currentData.profile || {};
    const initials = computeInitials(p.name, p.initials);

    document.title = `${p.name || "Developer"} — Portfolio & GitHub Projects`;

    setText("brand-initials", initials);
    setText("card-initials", initials);
    setText("brand-name", p.name);
    setText("hero-name", p.name);
    setText("footer-name", p.name);
    setText("footer-year", String(new Date().getFullYear()));
    setText("hero-availability", p.availability || "Open to Opportunities");
    setText("hero-headline", p.headline || p.role);
    setText("hero-bio", p.bio);
    setText("card-role", p.role);
    setText("card-location", p.location);
    setText("hero-email-text", p.email ? "Copy Email" : "Email");
    setText("contact-email-display", p.email || "");
    setText("contact-phone-display", p.phone || "");

    const phoneCard = document.getElementById("contact-phone-link");
    if (phoneCard) {
      const cleanPhone = (p.phone || "").replace(/[^\d+]/g, "");
      phoneCard.hidden = !cleanPhone;
      if (cleanPhone) phoneCard.setAttribute("href", `tel:${cleanPhone}`);
    }

    setLink("hero-linkedin-btn", p.linkedinUrl);
    setLink("hero-github-btn", p.githubUrl);
    setLink("contact-linkedin-link", p.linkedinUrl);
    setLink("contact-github-link", p.githubUrl);
    setLink("footer-linkedin-link", p.linkedinUrl);
    setLink("footer-github-link", p.githubUrl);

    setText("contact-linkedin-display", formatHandle(p.linkedinUrl, "Connect on LinkedIn"));
    setText("contact-github-display", formatHandle(p.githubUrl, "View Repositories"));

    const statsEl = document.getElementById("hero-stats");
    if (statsEl) {
      statsEl.innerHTML = "";
      const projectCount = (currentData.projects || []).length;
      const stats = Array.isArray(p.stats) && p.stats.length ? cloneData(p.stats) : [];
      if (stats[0]) {
        stats[0].value = String(projectCount);
      }
      stats.forEach((item) => {
        const card = createEl("div", "stat-card");
        card.appendChild(createEl("div", "stat-value", item.value));
        card.appendChild(createEl("div", "stat-label", item.label));
        statsEl.appendChild(card);
      });
    }

    const highlightsEl = document.getElementById("about-highlights");
    if (highlightsEl) {
      highlightsEl.innerHTML = "";
      (p.aboutHighlights || []).forEach((line) => {
        highlightsEl.appendChild(createEl("li", "", line));
      });
    }
  }

  /* ================= GitHub Live Auto-Sync ================= */

  function extractRepoKey(url) {
    if (!url) return "";
    try {
      const parsed = new URL(url);
      const parts = parsed.pathname.split("/").filter(Boolean);
      return parts.length >= 2 ? parts[1].toLowerCase() : "";
    } catch (_) {
      return "";
    }
  }

  function prettifyRepoTitle(repoName) {
    return String(repoName || "Project")
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/[-_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }

  function inferCategoryFromRepo(repo) {
    const text = [
      repo.name || "",
      repo.description || "",
      repo.language || "",
      ...(repo.topics || [])
    ]
      .join(" ")
      .toLowerCase();

    if (/(jupyter|keras|tensorflow|opencv|scikit|pandas|ml|ai|nlp|vision|emotion|pdf|data)/.test(text)) {
      return "AI & Data";
    }
    if (/(django|fastapi|flask|react|next|fullstack|ecommerce|commerce|node|express|postgres|mysql)/.test(text)) {
      return "Full Stack";
    }
    if (/(html|css|scss|javascript|typescript|bootstrap|tailwind|ui|tour|frontend|portfolio)/.test(text)) {
      return "Frontend & UI";
    }
    return "Backend & Tools";
  }

  function pickBannerForCategory(category) {
    switch (category) {
      case "AI & Data":
        return "assets/projects/project-ai-workspace.svg";
      case "Full Stack":
        return "assets/projects/project-commerce.svg";
      case "Frontend & UI":
        return "assets/projects/project-analytics.svg";
      default:
        return "assets/projects/project-devops.svg";
    }
  }

  function buildProjectFromGitHubRepo(repo) {
    const category = inferCategoryFromRepo(repo);
    const title = prettifyRepoTitle(repo.name);
    const lang = repo.language || "Software";
    const topics = Array.isArray(repo.topics) ? repo.topics : [];
    const stack = Array.from(new Set([lang, ...topics.slice(0, 5)].filter(Boolean)));
    const year = repo.pushed_at ? String(new Date(repo.pushed_at).getFullYear()) : String(new Date().getFullYear());
    const hasDesc = Boolean(repo.description && repo.description.trim());

    const fallbackTagline = `${lang} repository published on GitHub${repo.fork ? " (forked & customized)" : ""}.`;
    const tagline = hasDesc ? repo.description.trim() : fallbackTagline;

    const highlights = [
      `Public GitHub repository (${repo.full_name}) synced automatically`,
      `Primary language: ${lang}${repo.stargazers_count > 0 ? ` • ${repo.stargazers_count} GitHub star(s)` : ""}`,
      repo.homepage ? `Live deployment configured at ${repo.homepage}` : "Full source code and commit history available on GitHub"
    ];

    return {
      id: `gh-${repo.name.toLowerCase()}`,
      repoName: repo.name,
      defaultBranch: repo.default_branch || "main",
      isAutoSynced: true,
      pushedAt: repo.pushed_at || repo.updated_at || "",
      title,
      tagline,
      category,
      year,
      featured: false,
      status: "Auto-Synced • GitHub",
      role: "Author & Developer",
      timeline: `Updated ${year}`,
      image: pickBannerForCategory(category),
      summary: hasDesc
        ? repo.description.trim()
        : `Public ${lang} project (${repo.name}) automatically synced from @${GITHUB_USERNAME} on GitHub.`,
      problem: hasDesc
        ? `Built ${title} to solve a practical ${category.toLowerCase()} workflow using ${lang}.`
        : `Designed and published ${title} as a public ${lang} project on GitHub.`,
      solution: `Implemented with ${stack.join(", ")} and published openly on GitHub under the ${repo.default_branch || "main"} branch.`,
      impact: repo.stargazers_count > 0
        ? `Publicly starred (${repo.stargazers_count}) on GitHub and ready for technical review.`
        : `Live on GitHub (${repo.name}) — automatically synced to this portfolio.`,
      highlights,
      techStack: stack,
      liveUrl: repo.homepage || "",
      githubUrl: repo.html_url
    };
  }

  function mergeGitHubReposIntoPortfolio(repos) {
    if (!Array.isArray(repos)) return;

    const curatedByRepo = new Map();
    const nonGitHubCurated = [];

    (baseData.projects || []).forEach((proj) => {
      const key = extractRepoKey(proj.githubUrl);
      if (key) {
        curatedByRepo.set(key, cloneData(proj));
      } else {
        nonGitHubCurated.push(cloneData(proj));
      }
    });

    const publicRepos = repos.filter((r) => {
      const repoName = String(r?.name || "").toLowerCase();
      return (
        r &&
        !r.private &&
        repoName !== GITHUB_USERNAME.toLowerCase() &&
        repoName !== `${GITHUB_USERNAME.toLowerCase()}.github.io`
      );
    });

    const autoAdded = [];
    const matchedCurated = [];

    publicRepos.forEach((repo) => {
      const key = String(repo.name || "").toLowerCase();
      const curated = curatedByRepo.get(key);
      if (curated) {
        curated.repoName = repo.name;
        curated.defaultBranch = repo.default_branch || "main";
        curated.pushedAt = repo.pushed_at || repo.updated_at || "";
        if (!curated.liveUrl && repo.homepage) {
          curated.liveUrl = repo.homepage;
        }
        matchedCurated.push(curated);
      } else {
        autoAdded.push(buildProjectFromGitHubRepo(repo));
      }
    });

    // Newly pushed GitHub repos appear first (sorted newest first), followed by curated projects
    autoAdded.sort((a, b) => String(b.pushedAt).localeCompare(String(a.pushedAt)));
    currentData.projects = [...autoAdded, ...matchedCurated, ...nonGitHubCurated];
  }

  function updateSyncStatus(text) {
    setText("github-sync-text", text);
  }

  function readCachedGitHubRepos() {
    try {
      const raw = localStorage.getItem(GITHUB_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.repos)) {
        return parsed;
      }
    } catch (_) {
      // Ignore cache errors.
    }
    return null;
  }

  function writeCachedGitHubRepos(repos) {
    try {
      localStorage.setItem(
        GITHUB_CACHE_KEY,
        JSON.stringify({ savedAt: Date.now(), repos })
      );
    } catch (_) {
      // Ignore quota errors.
    }
  }

  async function syncGitHubProjects() {
    const cached = readCachedGitHubRepos();
    if (cached && cached.repos.length) {
      mergeGitHubReposIntoPortfolio(cached.repos);
      renderProfile();
      renderCategoryFilters();
      renderProjects();
    }

    try {
      const url = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;
      const res = await fetch(url, { cache: "no-cache" });
      if (!res.ok) {
        updateSyncStatus(`GitHub @${GITHUB_USERNAME} (${currentData.projects.length} projects)`);
        return;
      }
      const repos = await res.json();
      if (Array.isArray(repos)) {
        writeCachedGitHubRepos(repos);
        mergeGitHubReposIntoPortfolio(repos);
        renderProfile();
        renderCategoryFilters();
        renderProjects();
        updateSyncStatus(`Live synced • ${currentData.projects.length} public repos`);
      }
    } catch (_) {
      updateSyncStatus(`GitHub @${GITHUB_USERNAME} (${currentData.projects.length} projects)`);
    }
  }

  async function enrichAutoSyncedProjectModal(proj) {
    if (!proj || !proj.isAutoSynced || !proj.repoName) return;
    const cacheKey = proj.repoName;
    if (readmeCache.has(cacheKey)) {
      applyEnrichedModalContent(proj, readmeCache.get(cacheKey));
      return;
    }

    const enriched = { summary: null, languages: null };
    try {
      const branch = encodeURIComponent(proj.defaultBranch || "main");
      const safeRepo = encodeURIComponent(proj.repoName);
      const [readmeRes, langRes] = await Promise.allSettled([
        fetch(`https://raw.githubusercontent.com/${GITHUB_USERNAME}/${safeRepo}/${branch}/README.md`),
        fetch(`https://api.github.com/repos/${GITHUB_USERNAME}/${safeRepo}/languages`)
      ]);

      if (readmeRes.status === "fulfilled" && readmeRes.value.ok) {
        const md = await readmeRes.value.text();
        const cleaned = md
          .replace(/^#.*$/gm, "")
          .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
          .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
          .replace(/`+/g, "")
          .trim()
          .split(/\n\s*\n/)
          .map((p) => p.replace(/\s+/g, " ").trim())
          .find((p) => p.length > 25);
        if (cleaned) enriched.summary = cleaned.slice(0, 360);
      }

      if (langRes.status === "fulfilled" && langRes.value.ok) {
        const langMap = await langRes.value.json();
        const langs = Object.keys(langMap || {});
        if (langs.length) enriched.languages = langs;
      }

      readmeCache.set(cacheKey, enriched);
      if (activeModalProject && activeModalProject.id === proj.id) {
        applyEnrichedModalContent(proj, enriched);
      }
    } catch (_) {
      // Non-fatal; baseline modal info already displayed.
    }
  }

  function applyEnrichedModalContent(proj, enriched) {
    if (!enriched) return;
    if (enriched.summary) {
      setText("modal-project-problem", enriched.summary);
      if (!proj.tagline || proj.tagline.includes("repository published on GitHub")) {
        setText("modal-project-tagline", enriched.summary);
      }
    }
    if (Array.isArray(enriched.languages) && enriched.languages.length) {
      const techEl = document.getElementById("modal-project-tech");
      if (techEl) {
        techEl.innerHTML = "";
        const mergedStack = Array.from(new Set([...enriched.languages, ...(proj.techStack || [])]));
        mergedStack.forEach((t) => techEl.appendChild(createEl("span", "tech-tag", t)));
      }
    }
  }

  /* ================= Rendering & Filters ================= */

  function getFilteredProjects() {
    const projects = currentData.projects || [];
    const term = filterState.search.trim().toLowerCase();

    return projects.filter((proj) => {
      if (filterState.featuredOnly && !proj.featured) return false;
      if (filterState.category !== "All" && proj.category !== filterState.category) return false;
      if (!term) return true;

      const haystack = [
        proj.title,
        proj.tagline,
        proj.summary,
        proj.category,
        proj.impact,
        ...(proj.techStack || [])
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(term);
    });
  }

  function renderCategoryFilters() {
    const container = document.getElementById("category-filters");
    if (!container) return;

    const projects = currentData.projects || [];
    const counts = new Map();
    projects.forEach((proj) => {
      const cat = proj.category || "Other";
      counts.set(cat, (counts.get(cat) || 0) + 1);
    });

    const categories = ["All", ...Array.from(counts.keys())];
    if (!categories.includes(filterState.category)) {
      filterState.category = "All";
    }

    container.innerHTML = "";
    categories.forEach((cat) => {
      const count = cat === "All" ? projects.length : counts.get(cat);
      const btn = createEl("button", "filter-pill", `${cat} (${count})`);
      btn.type = "button";
      if (cat === filterState.category) btn.classList.add("active");
      btn.addEventListener("click", () => {
        filterState.category = cat;
        renderCategoryFilters();
        renderProjects();
      });
      container.appendChild(btn);
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const emptyEl = document.getElementById("projects-empty");
    const metaEl = document.getElementById("projects-count-meta");
    if (!grid) return;

    const total = (currentData.projects || []).length;
    const filtered = getFilteredProjects();

    if (metaEl) {
      metaEl.textContent = `Showing ${filtered.length} of ${total} public project${total === 1 ? "" : "s"}`;
    }

    grid.innerHTML = "";
    if (!filtered.length) {
      if (emptyEl) emptyEl.hidden = false;
      return;
    }
    if (emptyEl) emptyEl.hidden = true;

    filtered.forEach((proj) => {
      const card = createEl("article", "project-card");

      const thumb = createEl("div", "project-thumb");
      const img = document.createElement("img");
      img.src = sanitizeUrl(proj.image, "assets/projects/project-commerce.svg");
      img.alt = `${proj.title} preview`;
      img.addEventListener("error", () => {
        img.src = "assets/projects/project-commerce.svg";
      });
      thumb.appendChild(img);

      const badges = createEl("div", "project-badges");
      badges.appendChild(createEl("span", "tag-pill", proj.category || "Project"));
      if (proj.isAutoSynced) {
        badges.appendChild(createEl("span", "tag-pill tag-amber", "New on GitHub"));
      } else if (proj.featured) {
        badges.appendChild(createEl("span", "tag-pill tag-amber", "Featured"));
      }
      thumb.appendChild(badges);
      card.appendChild(thumb);

      const body = createEl("div", "project-body");
      const metaRow = createEl("div", "project-meta-row");
      metaRow.appendChild(createEl("span", "", proj.role || "Developer"));
      metaRow.appendChild(createEl("span", "", proj.year || ""));
      body.appendChild(metaRow);

      body.appendChild(createEl("h3", "project-title", proj.title));
      body.appendChild(createEl("p", "project-tagline", proj.tagline));

      if (proj.impact) {
        body.appendChild(createEl("div", "project-impact", proj.impact));
      }

      const techWrap = createEl("div", "tech-tags");
      const stack = proj.techStack || [];
      stack.slice(0, 4).forEach((tech) => {
        techWrap.appendChild(createEl("span", "tech-tag", tech));
      });
      if (stack.length > 4) {
        techWrap.appendChild(createEl("span", "tech-tag", `+${stack.length - 4}`));
      }
      body.appendChild(techWrap);

      const footer = createEl("div", "project-footer");
      const caseBtn = createEl("button", "btn btn-accent btn-sm", "Case Study");
      caseBtn.type = "button";
      caseBtn.addEventListener("click", () => openProjectModal(proj));
      footer.appendChild(caseBtn);

      const extLinks = createEl("div", "project-ext-links");
      if (proj.liveUrl && sanitizeUrl(proj.liveUrl, "") !== "") {
        const liveA = createEl("a", "btn btn-ghost btn-sm", "Live");
        liveA.href = sanitizeUrl(proj.liveUrl);
        liveA.target = "_blank";
        liveA.rel = "noopener noreferrer";
        extLinks.appendChild(liveA);
      }
      if (proj.githubUrl && sanitizeUrl(proj.githubUrl, "") !== "") {
        const gitA = createEl("a", "btn btn-outline btn-sm", "Code");
        gitA.href = sanitizeUrl(proj.githubUrl);
        gitA.target = "_blank";
        gitA.rel = "noopener noreferrer";
        extLinks.appendChild(gitA);
      }
      footer.appendChild(extLinks);
      body.appendChild(footer);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;
    grid.innerHTML = "";
    (currentData.skills || []).forEach((group) => {
      const card = createEl("div", "skill-card");
      card.appendChild(createEl("h3", "", group.group));
      const tags = createEl("div", "tech-tags");
      (group.items || []).forEach((item) => {
        tags.appendChild(createEl("span", "tech-tag", item));
      });
      card.appendChild(tags);
      grid.appendChild(card);
    });
  }

  function renderBackground() {
    const expEl = document.getElementById("experience-timeline");
    if (expEl) {
      expEl.innerHTML = "";
      (currentData.experience || []).forEach((exp) => {
        const item = createEl("article", "timeline-item");
        const head = createEl("div", "timeline-head");
        head.appendChild(createEl("h4", "", exp.role));
        head.appendChild(createEl("span", "timeline-period", exp.period));
        item.appendChild(head);
        item.appendChild(createEl("div", "timeline-org", `${exp.organization}${exp.location ? " • " + exp.location : ""}`));
        item.appendChild(createEl("p", "timeline-summary", exp.summary));
        if (Array.isArray(exp.achievements) && exp.achievements.length) {
          const ul = createEl("ul", "highlights-list");
          exp.achievements.forEach((ach) => ul.appendChild(createEl("li", "", ach)));
          item.appendChild(ul);
        }
        expEl.appendChild(item);
      });
    }

    const eduEl = document.getElementById("education-list");
    if (eduEl) {
      eduEl.innerHTML = "";
      (currentData.education || []).forEach((edu) => {
        const item = createEl("article", "timeline-item");
        const head = createEl("div", "timeline-head");
        head.appendChild(createEl("h4", "", edu.degree));
        head.appendChild(createEl("span", "timeline-period", edu.period));
        item.appendChild(head);
        item.appendChild(createEl("div", "timeline-org", edu.institution));
        item.appendChild(createEl("p", "timeline-summary", edu.details));
        eduEl.appendChild(item);
      });
    }

    const certsEl = document.getElementById("certifications-list");
    if (certsEl) {
      certsEl.innerHTML = "";
      (currentData.certifications || []).forEach((cert) => {
        certsEl.appendChild(createEl("li", "", cert));
      });
    }
  }

  function openProjectModal(proj) {
    activeModalProject = proj;
    const modal = document.getElementById("project-modal");
    if (!modal) return;

    const img = document.getElementById("modal-project-image");
    if (img) {
      img.src = sanitizeUrl(proj.image, "assets/projects/project-commerce.svg");
      img.alt = proj.title;
    }

    setText("modal-project-category", proj.category || "Project");
    const statusBadge = document.getElementById("modal-project-status");
    if (statusBadge) {
      statusBadge.textContent = proj.status || (proj.featured ? "Featured" : "Completed");
    }
    setText("modal-project-role", proj.role || "Developer");
    setText("modal-project-timeline", proj.timeline || "Project");
    setText("modal-project-year", proj.year || "");
    setText("modal-project-title", proj.title);
    setText("modal-project-tagline", proj.tagline);

    const impactBox = document.getElementById("modal-impact-box");
    if (impactBox) {
      impactBox.hidden = !proj.impact;
      setText("modal-project-impact", proj.impact || "");
    }

    setText("modal-project-problem", proj.problem || proj.summary || "");
    setText("modal-project-solution", proj.solution || proj.summary || "");

    const highlightsEl = document.getElementById("modal-project-highlights");
    if (highlightsEl) {
      highlightsEl.innerHTML = "";
      (proj.highlights || []).forEach((h) => highlightsEl.appendChild(createEl("li", "", h)));
    }

    const techEl = document.getElementById("modal-project-tech");
    if (techEl) {
      techEl.innerHTML = "";
      (proj.techStack || []).forEach((t) => techEl.appendChild(createEl("span", "tech-tag", t)));
    }

    const liveBtn = document.getElementById("modal-live-link");
    if (liveBtn) {
      const safeLive = sanitizeUrl(proj.liveUrl, "");
      liveBtn.hidden = !safeLive;
      if (safeLive) liveBtn.href = safeLive;
    }

    const gitBtn = document.getElementById("modal-github-link");
    if (gitBtn) {
      const safeGit = sanitizeUrl(proj.githubUrl, "");
      gitBtn.hidden = !safeGit;
      if (safeGit) gitBtn.href = safeGit;
    }

    modal.hidden = false;
    if (proj.isAutoSynced) {
      enrichAutoSyncedProjectModal(proj);
    }
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (modal) modal.hidden = true;
    activeModalProject = null;
  }

  async function detectLocalServer() {
    const host = window.location.hostname;
    const isLocalHost = host === "127.0.0.1" || host === "localhost";
    if (!isLocalHost || (window.location.protocol !== "http:" && window.location.protocol !== "https:")) {
      return false;
    }
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      if (res.ok) {
        serverAvailable = true;
        return true;
      }
    } catch (_) {
      serverAvailable = false;
    }
    return false;
  }

  async function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const statusEl = document.getElementById("contact-form-status");
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) return;

    if (serverAvailable) {
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message })
        });
        if (res.ok) {
          if (statusEl) statusEl.textContent = "Message sent successfully!";
          showToast("Message sent successfully!");
          form.reset();
          return;
        }
      } catch (_) {
        // Fall back to mailto draft below.
      }
    }

    const recipient = (currentData.profile && currentData.profile.email) || "";
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    if (statusEl) {
      statusEl.textContent = recipient
        ? `Opening email draft to ${recipient}...`
        : "Message prepared.";
    }
    if (recipient) {
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    }
    showToast("Prepared email message!");
  }

  function renderAll() {
    renderProfile();
    renderCategoryFilters();
    renderProjects();
    renderSkills();
    renderBackground();
  }

  function wireEvents() {
    document.getElementById("theme-toggle")?.addEventListener("click", toggleTheme);

    const mobileNav = document.getElementById("mobile-nav");
    const mobileToggle = document.getElementById("mobile-menu-toggle");
    mobileToggle?.addEventListener("click", () => {
      if (!mobileNav) return;
      const isOpening = mobileNav.hidden;
      mobileNav.hidden = !isOpening;
      mobileToggle.setAttribute("aria-expanded", String(isOpening));
    });
    mobileNav?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileToggle?.setAttribute("aria-expanded", "false");
      });
    });

    const searchInput = document.getElementById("project-search");
    searchInput?.addEventListener("input", (e) => {
      filterState.search = e.target.value || "";
      renderProjects();
    });

    const featuredToggle = document.getElementById("featured-only-toggle");
    featuredToggle?.addEventListener("change", (e) => {
      filterState.featuredOnly = Boolean(e.target.checked);
      renderProjects();
    });

    document.getElementById("reset-filters-btn")?.addEventListener("click", () => {
      filterState.category = "All";
      filterState.featuredOnly = false;
      filterState.search = "";
      if (searchInput) searchInput.value = "";
      if (featuredToggle) featuredToggle.checked = false;
      renderCategoryFilters();
      renderProjects();
    });

    const copyEmailAction = () => {
      const email = currentData.profile?.email;
      if (email) copyText(email, `Copied ${email}`);
    };
    document.getElementById("hero-copy-email")?.addEventListener("click", copyEmailAction);
    document.getElementById("contact-copy-email-btn")?.addEventListener("click", copyEmailAction);

    document.getElementById("close-project-modal")?.addEventListener("click", closeProjectModal);
    document.getElementById("project-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "project-modal") closeProjectModal();
    });

    document.getElementById("contact-form")?.addEventListener("submit", handleContactSubmit);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProjectModal();
      }
    });
  }

  initTheme();
  renderAll();
  wireEvents();
  detectLocalServer();
  syncGitHubProjects();
})();
