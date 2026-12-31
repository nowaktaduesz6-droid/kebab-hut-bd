(() => {
  const cfg = window.SITE_CONFIG;
  const menuData = window.MENU_DATA || [];
  const saucesData = window.SAUCES_DATA || [];
  const boardsData = window.MENU_BOARDS || [];

  let activeCategory = "all";
  let searchQuery = "";
  let currentBoardIdx = 0;

  /* -------------------------------------------------------
     1. Uzupełnienie danych kontaktowych i godzin z config.js
     ------------------------------------------------------- */
  function hydrateSiteConfig() {
    if (!cfg) return;

    const headerPhoneLink = document.getElementById("headerPhoneLink");
    const headerPhoneText = document.getElementById("headerPhoneText");
    if (headerPhoneLink && headerPhoneText) {
      headerPhoneLink.href = cfg.contact.phoneHref || "#kontakt";
      headerPhoneText.textContent = cfg.contact.phoneDisplay;
    }

    const addr1 = document.getElementById("contactAddress1");
    const addr2 = document.getElementById("contactAddress2");
    const phone = document.getElementById("contactPhone");
    const emailRow = document.getElementById("contactEmailRow");
    const emailEl = document.getElementById("contactEmail");
    const mapsBtn = document.getElementById("mapsBtn");

    if (addr1) addr1.textContent = cfg.contact.addressLine1;
    if (addr2) addr2.textContent = cfg.contact.addressLine2;
    if (phone) {
      phone.textContent = cfg.contact.phoneDisplay;
      phone.href = cfg.contact.phoneHref;
    }
    if (cfg.contact.email && emailRow && emailEl) {
      emailRow.hidden = false;
      emailEl.textContent = cfg.contact.email;
      emailEl.href = `mailto:${cfg.contact.email}`;
    }
    if (mapsBtn && cfg.contact.googleMapsUrl) {
      mapsBtn.href = cfg.contact.googleMapsUrl;
    }

    const highlightsWrap = document.getElementById("contactHighlights");
    if (highlightsWrap && Array.isArray(cfg.highlights)) {
      highlightsWrap.innerHTML = cfg.highlights
        .map((text) => `<span class="highlight-chip">${escapeHtml(text)}</span>`)
        .join("");
    }

    const hoursList = document.getElementById("hoursList");
    if (hoursList && Array.isArray(cfg.hours)) {
      hoursList.innerHTML = cfg.hours
        .map(
          (row) => `
          <li>
            <span class="hours-days">${escapeHtml(row.days)}</span>
            <span class="hours-time">${escapeHtml(row.time)}</span>
          </li>`
        )
        .join("");
    }

    const placeholderNotice = document.getElementById("placeholderNotice");
    if (placeholderNotice) {
      placeholderNotice.hidden = !cfg.showPlaceholderNotice;
    }

    const yearEl = document.getElementById("footerYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* -------------------------------------------------------
     2. Zakładki kategorii + renderowanie pełnego menu
     ------------------------------------------------------- */
  function renderCategoryTabs() {
    const tabsEl = document.getElementById("categoryTabs");
    if (!tabsEl) return;

    const totalCount = menuData.reduce((sum, cat) => sum + cat.items.length, 0);
    const tabs = [
      { id: "all", label: "Wszystkie", count: totalCount },
      ...menuData.map((cat) => ({
        id: cat.id,
        label: cat.title,
        count: cat.items.length,
      })),
    ];

    tabsEl.innerHTML = tabs
      .map(
        (t) => `
        <button
          type="button"
          class="cat-tab${t.id === activeCategory ? " active" : ""}"
          data-cat="${t.id}"
          role="tab"
          aria-selected="${t.id === activeCategory}"
        >
          <span>${escapeHtml(t.label)}</span>
          <span class="cat-tab-count">${t.count}</span>
        </button>`
      )
      .join("");

    tabsEl.querySelectorAll(".cat-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderCategoryTabs();
        renderMenu();
      });
    });
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function formatBannerTitle(title, accentWord) {
    if (!accentWord) return escapeHtml(title);
    const idx = title.toLowerCase().lastIndexOf(accentWord.toLowerCase());
    if (idx === -1) return escapeHtml(title);
    const before = escapeHtml(title.slice(0, idx));
    const accent = escapeHtml(title.slice(idx, idx + accentWord.length));
    const after = escapeHtml(title.slice(idx + accentWord.length));
    return `${before}<span class="accent-word">${accent}</span>${after}`;
  }

  function renderMenu() {
    const container = document.getElementById("menuContainer");
    const emptyBox = document.getElementById("menuEmpty");
    const emptyQuery = document.getElementById("emptyQuery");
    if (!container) return;

    const normQuery = normalizeText(searchQuery.trim());
    const numericQuery = searchQuery.trim().replace(/^#/, "");

    const filteredCats = menuData
      .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
      .map((cat) => {
        if (!normQuery) return cat;
        const catMatches = normalizeText(cat.title).includes(normQuery);
        const items = cat.items.filter((item) => {
          if (catMatches) return true;
          const haystack = normalizeText(
            `${item.name} ${item.nameHighlight || ""} ${item.desc}`
          );
          const numMatch =
            /^\d+$/.test(numericQuery) && String(item.num) === numericQuery;
          return haystack.includes(normQuery) || numMatch;
        });
        return { ...cat, items };
      })
      .filter((cat) => cat.items.length > 0);

    if (filteredCats.length === 0) {
      container.innerHTML = "";
      if (emptyBox && emptyQuery) {
        emptyQuery.textContent = searchQuery.trim();
        emptyBox.hidden = false;
      }
      return;
    }

    if (emptyBox) emptyBox.hidden = true;

    const singleCatMode = activeCategory !== "all" || filteredCats.length === 1;

    container.innerHTML = filteredCats
      .map((cat) => {
        const isWide = singleCatMode || cat.columns.length >= 4;
        const headCols = cat.columns
          .map((col) => `<th>${escapeHtml(col)}</th>`)
          .join("");

        const rows = cat.items
          .map((item) => {
            const namePart = item.name ? `${escapeHtml(item.name)} ` : "";
            const highlightPart = item.nameHighlight
              ? `<span class="highlight-red">${escapeHtml(item.nameHighlight)}</span>`
              : "";
            const descPart = item.desc
              ? `<div class="dish-desc">${escapeHtml(item.desc)}</div>`
              : "";

            const priceCells = item.prices
              .map((p, idx) => {
                if (p === null || p === undefined) {
                  return `<td class="price-cell price-empty">—</td>`;
                }
                const highlightPrice =
                  item.special && idx === item.prices.length - 1;
                return `<td class="price-cell${
                  highlightPrice ? " price-highlight" : ""
                }">${p}</td>`;
              })
              .join("");

            return `
              <tr class="${item.special ? "is-special" : ""}">
                <td>
                  <div class="dish-cell">
                    <span class="dish-num">${item.num}</span>
                    <div class="dish-info">
                      <div class="dish-name">${namePart}${highlightPart}</div>
                      ${descPart}
                    </div>
                  </div>
                </td>
                ${priceCells}
              </tr>`;
          })
          .join("");

        return `
          <article class="menu-category-card${isWide ? " span-wide" : ""}" id="cat-${cat.id}">
            <div class="cat-banner">
              <div class="cat-banner-text">
                <span class="cat-banner-badge">${escapeHtml(cat.badge)}</span>
                <h3 class="cat-banner-title">${formatBannerTitle(cat.title, cat.accentWord)}</h3>
              </div>
              <img class="cat-banner-img" src="${cat.image}" alt="${escapeHtml(cat.title)}" loading="lazy" />
            </div>
            <div class="menu-table-wrap">
              <table class="menu-table">
                <thead>
                  <tr>
                    <th>${escapeHtml(cat.firstColLabel || "Ceny w zł")}</th>
                    ${headCols}
                  </tr>
                </thead>
                <tbody>
                  ${rows}
                </tbody>
              </table>
            </div>
          </article>`;
      })
      .join("");
  }

  /* -------------------------------------------------------
     3. Renderowanie sosów
     ------------------------------------------------------- */
  function renderSauces() {
    const grid = document.getElementById("saucesGrid");
    if (!grid) return;

    grid.innerHTML = saucesData
      .map(
        (s) => `
        <article class="sauce-card">
          <div class="sauce-img-wrap">
            <img src="${s.image}" alt="${escapeHtml(s.name)}" loading="lazy" />
          </div>
          <span class="sauce-level${s.level === "Ostry" ? " hot" : ""}">${escapeHtml(s.level)}</span>
          <h3>${escapeHtml(s.name)}</h3>
          <p>${escapeHtml(s.note)}</p>
        </article>`
      )
      .join("");
  }

  /* -------------------------------------------------------
     4. Galeria tablic menu + Lightbox
     ------------------------------------------------------- */
  function renderBoards() {
    const grid = document.getElementById("boardsGrid");
    if (!grid) return;

    grid.innerHTML = boardsData
      .map(
        (b, idx) => `
        <button type="button" class="board-card" data-board-idx="${idx}" aria-label="Powiększ tablicę: ${escapeHtml(b.title)}">
          <div class="board-thumb">
            <img src="${b.src}" alt="${escapeHtml(b.title)} — tablica menu KEBAB HUT BD" loading="lazy" />
            <span class="board-zoom-pill">Powiększ</span>
          </div>
          <div class="board-meta">
            <strong>${escapeHtml(b.title)}</strong>
            <span>${escapeHtml(b.range)}</span>
          </div>
        </button>`
      )
      .join("");

    grid.querySelectorAll(".board-card").forEach((card) => {
      card.addEventListener("click", () => {
        openLightbox(Number(card.dataset.boardIdx));
      });
    });
  }

  function openLightbox(index) {
    currentBoardIdx = (index + boardsData.length) % boardsData.length;
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    updateLightboxContent();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.hidden = true;
    document.body.style.overflow = "";
  }

  function updateLightboxContent() {
    const board = boardsData[currentBoardIdx];
    if (!board) return;
    const img = document.getElementById("lightboxImg");
    const title = document.getElementById("lightboxTitle");
    const counter = document.getElementById("lightboxCounter");
    const dl = document.getElementById("lightboxDownload");

    if (img) {
      img.src = board.src;
      img.alt = `${board.title} — KEBAB HUT BD`;
    }
    if (title) title.textContent = `${board.title} (${board.range})`;
    if (counter) counter.textContent = `${currentBoardIdx + 1} / ${boardsData.length}`;
    if (dl) dl.href = board.src;
  }

  function bindEvents() {
    // Wyszukiwarka menu
    const searchInput = document.getElementById("menuSearch");
    const clearBtn = document.getElementById("clearSearch");
    const resetBtn = document.getElementById("resetFiltersBtn");

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        if (clearBtn) clearBtn.hidden = searchQuery.length === 0;
        renderMenu();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        clearBtn.hidden = true;
        renderMenu();
        if (searchInput) searchInput.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeCategory = "all";
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        if (clearBtn) clearBtn.hidden = true;
        renderCategoryTabs();
        renderMenu();
      });
    }

    // Nawigacja mobilna
    const navToggle = document.getElementById("navToggle");
    const mobileNav = document.getElementById("mobileNav");
    if (navToggle && mobileNav) {
      navToggle.addEventListener("click", () => {
        const isOpen = !mobileNav.hidden;
        mobileNav.hidden = isOpen;
        navToggle.setAttribute("aria-expanded", String(!isOpen));
      });
      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileNav.hidden = true;
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Lightbox
    const lbClose = document.getElementById("lightboxClose");
    const lbBackdrop = document.getElementById("lightboxBackdrop");
    const lbPrev = document.getElementById("lightboxPrev");
    const lbNext = document.getElementById("lightboxNext");

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbBackdrop) lbBackdrop.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", () => openLightbox(currentBoardIdx - 1));
    if (lbNext) lbNext.addEventListener("click", () => openLightbox(currentBoardIdx + 1));

    document.addEventListener("keydown", (e) => {
      const lb = document.getElementById("lightbox");
      if (!lb || lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(currentBoardIdx - 1);
      if (e.key === "ArrowRight") openLightbox(currentBoardIdx + 1);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  hydrateSiteConfig();
  renderCategoryTabs();
  renderMenu();
  renderSauces();
  renderBoards();
  bindEvents();
})();
