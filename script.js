(() => {
  const cfg = window.SITE_CONFIG;
  const menuData = window.MENU_DATA || [];
  const saucesData = window.SAUCES_DATA || [];

  let activeCategory = "all";
  let searchQuery = "";

  /* -------------------------------------------------------
     1. Dane lokalu + status Otwarte / Zamknięte (czas PL)
     ------------------------------------------------------- */
  function hydrateSiteConfig() {
    if (!cfg) return;

    const headerPhoneLink = document.getElementById("headerPhoneLink");
    const headerPhoneText = document.getElementById("headerPhoneText");
    if (headerPhoneLink && headerPhoneText) {
      headerPhoneLink.href = cfg.contact.phoneHref;
      headerPhoneText.textContent = cfg.contact.phoneDisplay;
    }

    const addr1 = document.getElementById("contactAddress1");
    const addr2 = document.getElementById("contactAddress2");
    const phone = document.getElementById("contactPhone");
    const mapsBtn = document.getElementById("mapsBtn");

    if (addr1) addr1.textContent = cfg.contact.addressLine1;
    if (addr2) addr2.textContent = cfg.contact.addressLine2;
    if (phone) {
      phone.textContent = cfg.contact.phoneDisplay;
      phone.href = cfg.contact.phoneHref;
    }
    if (mapsBtn) mapsBtn.href = cfg.contact.googleMapsUrl;

    const hoursList = document.getElementById("hoursList");
    if (hoursList && Array.isArray(cfg.hours)) {
      hoursList.innerHTML = cfg.hours
        .map(
          (row) =>
            `<li><span>${escapeHtml(row.days)}</span><strong>${escapeHtml(row.time)}</strong></li>`
        )
        .join("");
    }

    const yearEl = document.getElementById("footerYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    updateLiveOpenStatus();
  }

  function updateLiveOpenStatus() {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Warsaw",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);

      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      const hour = Number(map.hour);
      const minute = Number(map.minute);
      const totalMins = hour * 60 + minute;
      const isSunday = map.weekday === "Sun";

      const openMins = isSunday ? 12 * 60 : 10 * 60;
      const closeMins = isSunday ? 22 * 60 : 23 * 60;
      const isOpen = totalMins >= openMins && totalMins < closeMins;

      const label = isOpen
        ? isSunday
          ? "Otwarte teraz • do 22:00"
          : "Otwarte teraz • do 23:00"
        : isSunday
        ? "Obecnie zamknięte • Ndz 12:00–22:00"
        : "Obecnie zamknięte • Pon–Sob 10:00–23:00";

      const topEl = document.getElementById("liveStatusTop");
      const cardEl = document.getElementById("liveStatusCard");
      [topEl, cardEl].forEach((el) => {
        if (!el) return;
        el.textContent = label;
        el.classList.toggle("is-closed", !isOpen);
      });
    } catch {
      // Pozostaw domyślny tekst w przypadku starszej przeglądarki
    }
  }

  /* -------------------------------------------------------
     2. Zakładki kategorii + renderowanie karty menu
     ------------------------------------------------------- */
  function renderCategoryTabs() {
    const tabsEl = document.getElementById("categoryTabs");
    if (!tabsEl) return;

    const tabs = [
      { id: "all", label: "Wszystkie" },
      ...menuData.map((cat) => ({ id: cat.id, label: cat.title })),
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
        >${escapeHtml(t.label)}</button>`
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
                    <div>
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
          <article class="menu-card${isWide ? " span-wide" : ""}" id="cat-${cat.id}">
            <div class="menu-card-head">
              <div class="menu-card-title-wrap">
                <span class="menu-card-badge">${escapeHtml(cat.badge)}</span>
                <h3 class="menu-card-title">${formatBannerTitle(cat.title, cat.accentWord)}</h3>
              </div>
              <img class="menu-card-img" src="${cat.image}" alt="${escapeHtml(cat.title)}" loading="lazy" />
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
        <article class="sauce-item">
          <div class="sauce-bowl">
            <img src="${s.image}" alt="${escapeHtml(s.name)}" loading="lazy" />
          </div>
          <span class="sauce-tag${s.level === "Ostry" ? " hot" : ""}">${escapeHtml(s.level)}</span>
          <h3>${escapeHtml(s.name)}</h3>
          <p>${escapeHtml(s.note)}</p>
        </article>`
      )
      .join("");
  }

  function bindEvents() {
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
  bindEvents();
})();
