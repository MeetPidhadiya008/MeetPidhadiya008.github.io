(function () {
  "use strict";

  const cfg = window.RESUME_CONFIG || { mode: "html", pdfPath: "assets/resume.pdf" };
  const data = window.RESUME_DATA || {};

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function safeUrl(url, fallback = "#") {
    if (!url || typeof url !== "string") return fallback;
    const trimmed = url.trim();
    if (trimmed.startsWith("assets/") || trimmed.startsWith("./") || (trimmed.startsWith("/") && !trimmed.startsWith("//"))) {
      return trimmed;
    }
    try {
      const parsed = new URL(trimmed);
      if (["http:", "https:", "mailto:", "tel:"].includes(parsed.protocol)) {
        return trimmed;
      }
    } catch (_) {
      return fallback;
    }
    return fallback;
  }

  function renderPdfMode() {
    const htmlSheet = document.getElementById("resume-sheet");
    const pdfWrap = document.getElementById("resume-pdf-container");
    const pdfFrame = document.getElementById("resume-pdf-frame");
    const pdfDownload = document.getElementById("resume-pdf-download");
    const printBtn = document.getElementById("print-resume-btn");
    const openPdfBtn = document.getElementById("open-pdf-btn");
    const safePdf = safeUrl(cfg.pdfPath, "assets/resume.pdf");

    if (htmlSheet) htmlSheet.hidden = true;
    if (pdfWrap) pdfWrap.hidden = false;
    if (printBtn) printBtn.hidden = true;
    if (pdfDownload) {
      pdfDownload.hidden = false;
      pdfDownload.href = safePdf;
    }
    if (openPdfBtn) {
      openPdfBtn.hidden = false;
      openPdfBtn.href = safePdf;
    }
    if (pdfFrame) {
      pdfFrame.src = safePdf;
    }
  }

  function renderHtmlMode() {
    const htmlSheet = document.getElementById("resume-sheet");
    const pdfWrap = document.getElementById("resume-pdf-container");
    const pdfDownload = document.getElementById("resume-pdf-download");
    const openPdfBtn = document.getElementById("open-pdf-btn");
    const printBtn = document.getElementById("print-resume-btn");

    if (htmlSheet) htmlSheet.hidden = false;
    if (pdfWrap) pdfWrap.hidden = true;
    if (pdfDownload) pdfDownload.hidden = true;
    if (openPdfBtn) openPdfBtn.hidden = true;
    if (printBtn) printBtn.hidden = false;

    const nameEl = document.getElementById("resume-name");
    if (nameEl) nameEl.textContent = data.name || "";

    const contactBar = document.getElementById("resume-contact-bar");
    if (contactBar) {
      contactBar.innerHTML = "";
      if (data.phone) {
        const cleanPhone = String(data.phone).replace(/[^\d+]/g, "");
        const a = el("a", "", data.phone);
        a.href = safeUrl(`tel:${cleanPhone}`);
        contactBar.appendChild(a);
      }
      if (data.email) {
        const a = el("a", "", data.email);
        a.href = safeUrl(`mailto:${data.email}`);
        contactBar.appendChild(a);
      }
      if (data.linkedinUrl) {
        const a = el("a", "", data.linkedinLabel || data.linkedinUrl);
        a.href = safeUrl(data.linkedinUrl);
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        contactBar.appendChild(a);
      }
      if (data.githubUrl) {
        const a = el("a", "", data.githubLabel || data.githubUrl);
        a.href = safeUrl(data.githubUrl);
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        contactBar.appendChild(a);
      }
    }

    const summaryEl = document.getElementById("resume-summary");
    if (summaryEl) {
      summaryEl.innerHTML = "";
      summaryEl.appendChild(el("strong", "", "SUMMARY — "));
      summaryEl.appendChild(document.createTextNode(data.summary || ""));
    }

    const skillsEl = document.getElementById("resume-skills");
    if (skillsEl) {
      skillsEl.innerHTML = "";
      (data.skills || []).forEach((s) => {
        const row = el("div", "skill-row");
        row.appendChild(el("strong", "", `${s.label}: `));
        row.appendChild(document.createTextNode(s.value || ""));
        skillsEl.appendChild(row);
      });
    }

    const expEl = document.getElementById("resume-experience");
    if (expEl) {
      expEl.innerHTML = "";
      (data.experience || []).forEach((item) => {
        const head = el("div", "entry-head");
        const left = el("div");
        left.appendChild(el("div", "entry-title", item.title));
        if (item.subtitle) left.appendChild(el("div", "entry-sub", item.subtitle));
        head.appendChild(left);
        head.appendChild(el("div", "entry-meta", item.period || ""));
        expEl.appendChild(head);

        if (Array.isArray(item.bullets) && item.bullets.length) {
          const ul = el("ul", "bullet-list");
          item.bullets.forEach((b) => ul.appendChild(el("li", "", b)));
          expEl.appendChild(ul);
        }
      });
    }

    const projEl = document.getElementById("resume-projects");
    if (projEl) {
      projEl.innerHTML = "";
      (data.projects || []).forEach((proj) => {
        const head = el("div", "entry-head");
        head.appendChild(el("div", "entry-title", proj.title));
        head.appendChild(el("div", "entry-meta", proj.meta || ""));
        projEl.appendChild(head);

        if (Array.isArray(proj.bullets) && proj.bullets.length) {
          const ul = el("ul", "bullet-list");
          proj.bullets.forEach((b) => ul.appendChild(el("li", "", b)));
          projEl.appendChild(ul);
        }
      });
    }

    const certsEl = document.getElementById("resume-certifications");
    if (certsEl) {
      certsEl.innerHTML = "";
      (data.certifications || []).forEach((c) => {
        certsEl.appendChild(el("li", "", c));
      });
    }

    const eduEl = document.getElementById("resume-education");
    if (eduEl) {
      eduEl.innerHTML = "";
      (data.education || []).forEach((edu) => {
        const head = el("div", "entry-head");
        const left = el("div");
        left.appendChild(el("div", "entry-title", edu.title));
        if (edu.subtitle) left.appendChild(el("div", "entry-sub", edu.subtitle));
        head.appendChild(left);
        head.appendChild(el("div", "entry-meta", edu.period || ""));
        eduEl.appendChild(head);
      });
    }
  }

  document.getElementById("print-resume-btn")?.addEventListener("click", () => {
    window.print();
  });

  if (cfg.mode === "pdf") {
    renderPdfMode();
  } else {
    renderHtmlMode();
  }
})();
