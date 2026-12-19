(() => {
  const ICONS = {
    arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    bookOpen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Toast */
  let toastEl = null;
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400);
  }

  const cases = [
    {
      name: "anki-mcp-server",
      title: "Anki MCP Server",
      stack: ["TypeScript", "MCP", "Codex CLI"],
      problem: "如何把 Udemy 字幕整理成記憶卡，同時保留使用者的審核權？",
      approach: "我在 Anki MCP Server 的開源分支上新增 Udemy Inbox。Codex 在唯讀環境產生草稿，服務驗證格式，使用者審核後才匯入 Anki。",
      flow: [["layers", "Udemy Inbox"], ["stars", "Codex 草稿"], ["bookmark", "人工審核"]]
    },
    {
      name: "gmail_parser",
      title: "Gmail E-Invoice Pipeline",
      stack: ["Python", "Gmail", "ETL"],
      problem: "電子發票散在 Gmail 信件裡，怎麼整理出消費明細？",
      approach: "用 Python 擷取財政部的電子發票通知信，解析信件欄位並清理資料，再彙整消費明細，方便後續統計分析。",
      flow: [["envelope", "Gmail"], ["receipt", "解析發票"], ["chart", "消費統計"]]
    },
    {
      name: "home-printer",
      title: "Home Printer",
      stack: ["Swift", "SwiftUI", "macOS", "iOS"],
      problem: "舊印表機不支援 AirPrint，怎麼從 iPhone 直接列印？",
      approach: "讓 Mac 充當手機與印表機之間的橋梁。在 iPhone 上選取並整理多份 PDF 或圖片，再交給 Mac 批次送印。",
      flow: [["phone", "iPhone"], ["laptop", "Mac"], ["printer", "印表機"]]
    }
  ];

  function initShowcase(root) {
    const list = root.querySelector(".choices");
    const panel = root.querySelector(".case");
    function select(item) {
      const project = window.KUO_DATA.projects.find(p => p.name === item.name);
      for (const button of list.children) {
        button.setAttribute("aria-pressed", String(button.value === item.name));
      }
      panel.innerHTML = `
        <h3>${item.title}</h3>
        <div class="stack">${item.stack.map(tag => `<span>${tag}</span>`).join("")}</div>
        <dl>
          <dt>問題</dt><dd>${item.problem}</dd>
          <dt>作法</dt><dd>${item.approach}</dd>
        </dl>
        <div class="flow">
          ${item.flow.map(([icon, step]) => `<span class="step"><i class="icon ${icon}"></i>${step}</span>`).join('<i class="icon arrow"></i>')}
        </div>
        <div class="case-links">
          <a class="source" href="${escapeHtml(project.repo)}"><i class="icon github"></i>原始碼（GitHub）<i class="icon external"></i></a>
          ${project.article ? `<a class="source" href="${escapeHtml(project.article)}">實作筆記<i class="icon external"></i></a>` : ""}
        </div>`;
    }
    for (const item of cases) {
      const button = document.createElement("button");
      button.type = "button";
      button.value = item.name;
      button.setAttribute("aria-controls", panel.id);
      button.innerHTML = `<i class="icon check"></i>${item.title}`;
      button.addEventListener("click", () => select(item));
      list.append(button);
    }
    select(cases[0]);
  }

  const showcase = document.querySelector(".showcase");
  if (showcase) {
    initShowcase(showcase);
    const home = document.querySelector('.mast nav a[href="/"]');
    const projects = document.querySelector('.mast nav a[href="/#projects"]');
    function syncNavigation() {
      const onProjects = location.hash === "#projects";
      (onProjects ? home : projects).removeAttribute("aria-current");
      (onProjects ? projects : home).setAttribute("aria-current", onProjects ? "location" : "page");
    }
    window.addEventListener("hashchange", syncNavigation);
    syncNavigation();
  }

  /* Render Featured Projects on Home */
  function renderProjects(container) {
    const data = window.KUO_DATA;
    if (!data || !container) return;
    container.innerHTML = data.projects
      .filter(project => !cases.some(item => item.name === project.name))
      .map(
        (p) => `
      <article class="bento-card project-card">
        <div>
          <div class="project-top">
            <span class="project-lang">
              <span class="lang-dot" style="background:${escapeHtml(p.langColor)}"></span>
              ${escapeHtml(p.lang)}
            </span>
            <div class="project-links">
              ${
                p.article
                  ? `<a class="project-link" href="${escapeHtml(p.article)}" target="_blank" rel="noopener noreferrer" aria-label="Read article about ${escapeHtml(p.title)}">${ICONS.bookOpen}<span>Article</span></a>`
                  : ""
              }
              <a class="project-link" href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHtml(p.title)} on GitHub">${ICONS.github}<span>Code</span></a>
            </div>
          </div>
          <h3 class="bento-title">${escapeHtml(p.title)}</h3>
          <p class="bento-text">${escapeHtml(p.summary)}</p>
        </div>
        <div class="pill-list">
          ${p.tags.map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  /* Render Article Card Markup */
  function articleCover(a) {
    return a.cover ? `<img class="article-cover" src="${escapeHtml(a.cover)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : "";
  }

  function articleCardHtml(a) {
    return `
      <a class="bento-card article-card" href="${escapeHtml(a.url)}" target="_blank" rel="noopener noreferrer">
        <div>
          ${articleCover(a)}
          <div class="article-meta">
            <span class="article-cat">${escapeHtml(a.category)}</span>
            <span class="article-date">${escapeHtml(a.displayDate)} · ${escapeHtml(a.lang)}</span>
          </div>
          <h3 class="article-title">${escapeHtml(a.title)}</h3>
          <p class="article-excerpt">${escapeHtml(a.excerpt)}</p>
        </div>
        <div class="article-footer">
          <div class="pill-list" style="margin-top:0">
            ${a.tags.slice(0, 2).map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("")}
          </div>
          <span class="article-read-cta">Medium ${ICONS.arrowUpRight}</span>
        </div>
      </a>`;
  }

  /* Render Home Latest Articles */
  const homeProjects = document.querySelector("[data-projects-grid]");
  if (homeProjects) renderProjects(homeProjects);

  const homeArticles = document.querySelector("[data-home-articles]");
  if (homeArticles && window.KUO_DATA) {
    homeArticles.innerHTML = window.KUO_DATA.articles
      .slice(0, 4)
      .map(articleCardHtml)
      .join("");
  }

  /* Blog Page: Featured + Filter + Live Search */
  const blogGrid = document.querySelector("[data-blog-grid]");
  const blogFeatured = document.querySelector("[data-blog-featured]");
  const filterWrap = document.querySelector("[data-blog-filters]");
  const searchInput = document.querySelector("[data-blog-search]");
  const countEl = document.querySelector("[data-blog-count]");

  if (blogGrid && window.KUO_DATA) {
    const articles = window.KUO_DATA.articles;
    const categories = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
    let activeCat = "All";
    let query = "";

    // Check URL query ?category=...
    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get("category");
    if (initialCat && categories.includes(initialCat)) {
      activeCat = initialCat;
    }

    if (blogFeatured && articles.length > 0) {
      const latest = articles[0];
      blogFeatured.innerHTML = `
        <a class="bento-card article-featured" href="${escapeHtml(latest.url)}" target="_blank" rel="noopener noreferrer">
          <div>
            <div class="article-meta" style="justify-content:flex-start">
              <span class="article-cat">Latest · ${escapeHtml(latest.category)}</span>
              <span class="article-date">${escapeHtml(latest.displayDate)} · ${escapeHtml(latest.lang)}</span>
            </div>
            <h2 class="article-title">${escapeHtml(latest.title)}</h2>
            <p class="article-excerpt">${escapeHtml(latest.excerpt)}</p>
            <div style="margin-top:1.25rem;display:flex;align-items:center;gap:1rem;flex-wrap:wrap">
              <span class="article-read-cta">Read on Medium ${ICONS.arrowUpRight}</span>
              <div class="pill-list" style="margin-top:0">
                ${latest.tags.map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>
          </div>
          ${latest.cover ? articleCover(latest) : `<div class="featured-visual" aria-hidden="true">
            <div class="code-line"><span class="code-ln">01</span><span><span class="code-key">article</span> = {</span></div>
            <div class="code-line"><span class="code-ln">02</span><span>&nbsp;&nbsp;<span class="code-key">published</span>: <span class="code-str">"${escapeHtml(latest.date)}"</span>,</span></div>
            <div class="code-line"><span class="code-ln">03</span><span>&nbsp;&nbsp;<span class="code-key">topic</span>: <span class="code-str">"${escapeHtml(latest.category)}"</span>,</span></div>
            <div class="code-line"><span class="code-ln">04</span><span>&nbsp;&nbsp;<span class="code-key">source</span>: <span class="code-val">medium.com/@kuonumber</span>,</span></div>
            <div class="code-line"><span class="code-ln">05</span><span>&nbsp;&nbsp;<span class="code-key">total_posts</span>: <span class="code-val">${articles.length}</span></span></div>
            <div class="code-line"><span class="code-ln">06</span><span>}</span></div>
          </div>`}
        </a>`;
    }

    if (filterWrap) {
      filterWrap.innerHTML = categories
        .map(
          (cat) =>
            `<button type="button" class="filter-btn${cat === activeCat ? " is-active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
        )
        .join("");

      filterWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-cat]");
        if (!btn) return;
        activeCat = btn.dataset.cat;
        filterWrap.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.cat === activeCat);
        });
        renderFilteredBlog();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value.trim().toLowerCase();
        renderFilteredBlog();
      });
    }

    function renderFilteredBlog() {
      const filtered = articles.filter((a) => {
        const catMatch = activeCat === "All" || a.category === activeCat;
        if (!catMatch) return false;
        if (!query) return true;
        const haystack = `${a.title} ${a.excerpt} ${a.category} ${a.tags.join(" ")}`.toLowerCase();
        return haystack.includes(query);
      });

      if (countEl) {
        countEl.textContent = `Showing ${filtered.length} of ${articles.length} articles`;
      }

      if (blogFeatured) {
        blogFeatured.style.display = activeCat === "All" && !query ? "" : "none";
      }

      if (filtered.length === 0) {
        blogGrid.innerHTML = `<div class="empty-state col-12">找不到符合「${escapeHtml(query)}」的文章，試試其他關鍵字或切換分類。</div>`;
        return;
      }

      const listToShow = activeCat === "All" && !query ? filtered.slice(1) : filtered;
      blogGrid.innerHTML = listToShow.map(articleCardHtml).join("");
    }

    renderFilteredBlog();
  }

  /* Copy Buttons (Contact) */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(val);
        showToast(`已複製：${val}`);
      } catch {
        showToast(`請手動複製：${val}`);
      }
    });
  });

  /* Contact Form -> Mailto + Copy Fallback */
  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    const buildPayload = () => {
      const fd = new FormData(contactForm);
      const name = String(fd.get("name") || "").trim();
      const email = String(fd.get("email") || "").trim();
      const topic = String(fd.get("topic") || "General Inquiry").trim();
      const message = String(fd.get("message") || "").trim();
      const subject = `[${topic}] From ${name || "Website Visitor"}`;
      const body = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`;
      return { subject, body, name, message };
    };

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const { subject, body } = buildPayload();
      const mailto = `mailto:v7368858@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      showToast("已開啟預設郵件程式，若未開啟可點擊右側複製訊息內容");
    });

    const copyMsgBtn = document.querySelector("[data-copy-message]");
    if (copyMsgBtn) {
      copyMsgBtn.addEventListener("click", async () => {
        const { subject, body } = buildPayload();
        const text = `To: v7368858@gmail.com\nSubject: ${subject}\n\n${body}`;
        try {
          await navigator.clipboard.writeText(text);
          showToast("已複製完整信件內容到剪貼簿");
        } catch {
          showToast("複製失敗，請直接寄信至 v7368858@gmail.com");
        }
      });
    }
  }

})();
