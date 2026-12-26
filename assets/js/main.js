(function () {
  const LANG_KEY = "scorpion81_lang";
  const CONFIG_OVERRIDE_KEY = "scorpion81_config_override";
  const CLOUD_CACHE_KEY = "scorpion81_cloud_config_cache";
  const CLOUD_CACHE_TTL_MS = 60 * 1000;

  const sbCfg = window.SCORPION81_SUPABASE || {};
  function isSupabaseConfigured() {
    return Boolean(
      sbCfg &&
        typeof sbCfg.url === "string" &&
        sbCfg.url.trim().startsWith("http") &&
        typeof sbCfg.anonKey === "string" &&
        sbCfg.anonKey.trim().length > 10
    );
  }

  const baseCfg = window.SCORPION81_CONFIG || {
    brandName: "Scorpion81",
    supportEmail: "support@scorpion81.com",
    githubUrl: "https://github.com/quynh-hai/scorpion81",
    lastUpdated: "2026-12-26",
    defaultLang: "en",
    supportedLangs: ["en", "vi"],
    overrides: { en: {}, vi: {} },
    apps: [],
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadEffectiveConfig() {
    const merged = deepClone(baseCfg);
    merged.overrides = merged.overrides || { en: {}, vi: {} };
    merged.overrides.en = merged.overrides.en || {};
    merged.overrides.vi = merged.overrides.vi || {};
    try {
      const raw = localStorage.getItem(CONFIG_OVERRIDE_KEY);
      if (raw) {
        const over = JSON.parse(raw);
        if (over && typeof over === "object") {
          if (typeof over.brandName === "string") merged.brandName = over.brandName;
          if (typeof over.supportEmail === "string") merged.supportEmail = over.supportEmail;
          if (typeof over.githubUrl === "string") merged.githubUrl = over.githubUrl;
          if (typeof over.lastUpdated === "string") merged.lastUpdated = over.lastUpdated;
          if (typeof over.defaultLang === "string") merged.defaultLang = over.defaultLang;
          if (Array.isArray(over.apps)) merged.apps = over.apps;
          if (over.overrides && typeof over.overrides === "object") {
            merged.overrides.en = Object.assign({}, merged.overrides.en, over.overrides.en || {});
            merged.overrides.vi = Object.assign({}, merged.overrides.vi, over.overrides.vi || {});
          }
        }
      }
    } catch (_) {}
    return merged;
  }

  function hasLocalOverride() {
    try {
      return Boolean(localStorage.getItem(CONFIG_OVERRIDE_KEY));
    } catch (_) {
      return false;
    }
  }

  let cfg = loadEffectiveConfig();
  const dict = window.SCORPION81_I18N || { en: {}, vi: {} };

  function detectLanguage() {
    // 1. Explicit URL query param (?lang=vi or ?lang=en)
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get("lang") || "").toLowerCase();
      if (cfg.supportedLangs.includes(qLang)) {
        return qLang;
      }
    } catch (_) {}

    // 2. Saved manual choice
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved && cfg.supportedLangs.includes(saved)) {
        return saved;
      }
    } catch (_) {}

    // 3. Browser / OS locale
    const langs =
      Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ""];
    for (const raw of langs) {
      const code = String(raw).toLowerCase();
      if (code.startsWith("vi")) return "vi";
    }

    // 4. Timezone fallback for Vietnam
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (tz === "Asia/Ho_Chi_Minh" || tz === "Asia/Saigon") {
        return "vi";
      }
    } catch (_) {}

    return cfg.defaultLang || "en";
  }

  let currentLang = detectLanguage();

  function t(key) {
    const langOver = (cfg.overrides && cfg.overrides[currentLang]) || {};
    if (key === "home.eyebrow" && langOver.homeEyebrow) return langOver.homeEyebrow;
    if (key === "home.subtitle" && langOver.homeSubtitle) return langOver.homeSubtitle;
    if (key === "support.response_desc" && langOver.supportResponse) return langOver.supportResponse;
    if (key === "home.title" && cfg.brandName) return cfg.brandName;
    if (key === "footer.copy") {
      const year = new Date().getFullYear();
      return currentLang === "vi"
        ? `© ${year} ${cfg.brandName}. Bảo lưu mọi quyền.`
        : `© ${year} ${cfg.brandName}. All rights reserved.`;
    }

    return (dict[currentLang] && dict[currentLang][key]) ||
      (dict.en && dict.en[key]) ||
      key;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderHomeApps() {
    const container = document.getElementById("apps-list");
    if (!container) return;

    const statusMap = {
      live: { cls: "badge-green", en: "Available", vi: "Sẵn sàng" },
      beta: { cls: "badge-orange", en: "Beta", vi: "Thử nghiệm" },
      coming_soon: { cls: "badge-blue", en: "Coming soon", vi: "Sắp ra mắt" },
    };

    const cards = (cfg.apps || []).map((app) => {
      const st = statusMap[app.status] || statusMap.live;
      const statusText = currentLang === "vi" ? st.vi : st.en;
      const desc =
        currentLang === "vi"
          ? app.descVi || app.descEn || ""
          : app.descEn || app.descVi || "";
      const platforms = Array.isArray(app.platforms) && app.platforms.length
        ? app.platforms.join(" · ")
        : "";
      const iconSrc = app.icon || "assets/img/checklist-icon.svg";
      const slug = app.slug || "";
      const privacySlug = app.privacySlug || "";
      const accountBadge = app.hasAccount
        ? `<span class="badge">${escapeHtml(t("home.badge_account"))}</span>`
        : "";
      const viewLink = slug
        ? `<a href="${escapeHtml(slug)}">${escapeHtml(t("home.view_app"))}</a>`
        : "";
      const privacyLink = privacySlug
        ? `<a href="${escapeHtml(privacySlug)}">${escapeHtml(t("home.privacy_policy"))}</a>`
        : "";

      return `
        <article class="card card-hover app-card">
          <img class="app-icon" src="${escapeHtml(iconSrc)}" alt="${escapeHtml(app.name)} app icon" width="68" height="68" />
          <div class="app-meta">
            <h3>${escapeHtml(app.name)}</h3>
            <div class="badge-row">
              <span class="badge ${st.cls}">${escapeHtml(statusText)}</span>
              ${platforms ? `<span class="badge badge-blue">${escapeHtml(platforms)}</span>` : ""}
              ${accountBadge}
            </div>
            <p class="section-sub">${escapeHtml(desc)}</p>
            <div class="card-links">
              ${viewLink}
              ${privacyLink}
            </div>
          </div>
        </article>
      `;
    });

    cards.push(`
      <article class="card app-card coming-soon-card">
        <div class="feature-icon feature-icon-lg">✨</div>
        <div class="app-meta">
          <h3>${escapeHtml(t("home.coming_soon_title"))}</h3>
          <p class="section-sub" style="margin-top: 8px;">${escapeHtml(t("home.coming_soon_desc"))}</p>
          <div class="card-links">
            <a href="${escapeHtml(cfg.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
      </article>
    `);

    container.innerHTML = cards.join("");
  }

  function renderDeleteAccountApps() {
    const select = document.getElementById("del-app");
    if (!select) return;
    const prev = select.value;
    const appsWithAccount = (cfg.apps || []).filter((a) => a.hasAccount !== false);
    const list = appsWithAccount.length ? appsWithAccount : [{ name: "Checklist" }];
    select.innerHTML = list
      .map((a) => `<option value="${escapeHtml(a.name)}">${escapeHtml(a.name)}</option>`)
      .join("");
    if (prev && list.some((a) => a.name === prev)) {
      select.value = prev;
    }
  }

  function applyTranslations(lang) {
    currentLang = cfg.supportedLangs.includes(lang) ? lang : cfg.defaultLang;
    document.documentElement.lang = currentLang;

    const titleKey = document.body.getAttribute("data-title-key");
    if (titleKey) {
      document.title = t(titleKey).replace(/Scorpion81/g, cfg.brandName);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key) el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    const checklist = (cfg.apps || []).find((a) => a.id === "checklist");
    if (checklist) {
      const iosBtn = document.querySelector("[data-store='ios']");
      const playBtn = document.querySelector("[data-store='android']");
      if (iosBtn) {
        if (checklist.appStoreUrl) {
          iosBtn.href = checklist.appStoreUrl;
          iosBtn.removeAttribute("aria-disabled");
          iosBtn.textContent = t("checklist.app_store");
        } else {
          iosBtn.removeAttribute("href");
          iosBtn.setAttribute("aria-disabled", "true");
          iosBtn.textContent = t("checklist.store_soon");
        }
      }
      if (playBtn) {
        if (checklist.playStoreUrl) {
          playBtn.href = checklist.playStoreUrl;
          playBtn.removeAttribute("aria-disabled");
          playBtn.textContent = t("checklist.play_store");
        } else {
          playBtn.removeAttribute("href");
          playBtn.setAttribute("aria-disabled", "true");
          playBtn.textContent = t("checklist.play_soon");
        }
      }
    }

    renderHomeApps();
    renderDeleteAccountApps();
  }

  function hydrateConfig() {
    document.querySelectorAll(".brand span").forEach((el) => {
      el.textContent = cfg.brandName;
    });

    document.querySelectorAll("[data-config-email]").forEach((el) => {
      el.textContent = cfg.supportEmail;
      if (el.tagName === "A") {
        el.href = `mailto:${cfg.supportEmail}`;
      }
    });

    document.querySelectorAll("[data-config-mailto]").forEach((el) => {
      const subject = el.getAttribute("data-subject") || `${cfg.brandName} Support`;
      el.href = `mailto:${cfg.supportEmail}?subject=${encodeURIComponent(subject)}`;
    });

    document.querySelectorAll("[data-config-github]").forEach((el) => {
      el.href = cfg.githubUrl;
    });

    document.querySelectorAll("[data-config-updated]").forEach((el) => {
      el.textContent = cfg.lastUpdated;
    });
  }

  function setupLangButtons() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (!lang || !cfg.supportedLangs.includes(lang)) return;
        try {
          localStorage.setItem(LANG_KEY, lang);
        } catch (_) {}
        applyTranslations(lang);
      });
    });
  }

  function setupMobileMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".site-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupDeleteAccountForm() {
    const form = document.getElementById("delete-account-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const app = (document.getElementById("del-app") || {}).value || "Checklist";
      const email = ((document.getElementById("del-email") || {}).value || "").trim();
      const note = ((document.getElementById("del-note") || {}).value || "").trim();

      const isVi = currentLang === "vi";
      const subject = isVi
        ? `[Xóa tài khoản] ${app} - ${email}`
        : `[Account Deletion Request] ${app} - ${email}`;

      const bodyLines = isVi
        ? [
            `Xin chào đội ngũ hỗ trợ ${cfg.brandName},`,
            "",
            `Tôi muốn yêu cầu xóa vĩnh viễn tài khoản và dữ liệu liên quan:`,
            `- Ứng dụng: ${app}`,
            `- Email đăng ký tài khoản: ${email}`,
            note ? `- Ghi chú: ${note}` : null,
            "",
            "Xin cảm ơn.",
          ]
        : [
            `Hello ${cfg.brandName} Support,`,
            "",
            `I would like to request permanent deletion of my account and associated data:`,
            `- App: ${app}`,
            `- Account email: ${email}`,
            note ? `- Note: ${note}` : null,
            "",
            "Thank you.",
          ];

      const body = bodyLines.filter((l) => l !== null).join("\n");
      window.location.href = `mailto:${cfg.supportEmail}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
    });
  }

  // Expose helper API for /admin/ page
  window.SCORPION81_RUNTIME = {
    STORAGE_KEY: CONFIG_OVERRIDE_KEY,
    getBaseConfig: () => deepClone(baseCfg),
    getEffectiveConfig: () => deepClone(cfg),
    hasLocalOverride,
    getLang: () => currentLang,
    saveLocalOverride: (nextCfg) => {
      localStorage.setItem(CONFIG_OVERRIDE_KEY, JSON.stringify(nextCfg));
      cfg = loadEffectiveConfig();
      hydrateConfig();
      applyTranslations(currentLang);
    },
    clearLocalOverride: () => {
      localStorage.removeItem(CONFIG_OVERRIDE_KEY);
      cfg = loadEffectiveConfig();
      hydrateConfig();
      applyTranslations(currentLang);
    },
    refresh: () => {
      cfg = loadEffectiveConfig();
      hydrateConfig();
      applyTranslations(currentLang);
    },
    isSupabaseConfigured,
    getSupabaseConfig: () => sbCfg,
    applyCloudConfig: (cloudObj) => {
      if (!cloudObj || typeof cloudObj !== "object") return;
      try {
        sessionStorage.setItem(
          CLOUD_CACHE_KEY,
          JSON.stringify({ ts: Date.now(), data: cloudObj })
        );
      } catch (_) {}
      if (!hasLocalOverride()) {
        cfg = Object.assign(deepClone(baseCfg), deepClone(cloudObj));
        cfg.overrides = cfg.overrides || { en: {}, vi: {} };
        cfg.overrides.en = cfg.overrides.en || {};
        cfg.overrides.vi = cfg.overrides.vi || {};
        hydrateConfig();
        applyTranslations(currentLang);
      }
    },
  };

  async function fetchCloudConfigIfAvailable() {
    if (!isSupabaseConfigured() || hasLocalOverride()) return;
    // Use short sessionStorage cache for snappy navigation
    try {
      const cachedRaw = sessionStorage.getItem(CLOUD_CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && Date.now() - cached.ts < CLOUD_CACHE_TTL_MS && cached.data) {
          cfg = Object.assign(deepClone(baseCfg), deepClone(cached.data));
          hydrateConfig();
          applyTranslations(currentLang);
          return;
        }
      }
    } catch (_) {}

    try {
      const base = sbCfg.url.replace(/\/+$/, "");
      const table = sbCfg.table || "site_config";
      const rowId = encodeURIComponent(sbCfg.rowId || "default");
      const res = await fetch(
        `${base}/rest/v1/${table}?id=eq.${rowId}&select=config,updated_at`,
        {
          headers: {
            apikey: sbCfg.anonKey,
            Authorization: `Bearer ${sbCfg.anonKey}`,
          },
        }
      );
      if (!res.ok) return;
      const rows = await res.json();
      if (Array.isArray(rows) && rows[0] && rows[0].config) {
        const cloudCfg = rows[0].config;
        try {
          sessionStorage.setItem(
            CLOUD_CACHE_KEY,
            JSON.stringify({ ts: Date.now(), data: cloudCfg })
          );
        } catch (_) {}
        cfg = Object.assign(deepClone(baseCfg), deepClone(cloudCfg));
        cfg.overrides = cfg.overrides || { en: {}, vi: {} };
        cfg.overrides.en = cfg.overrides.en || {};
        cfg.overrides.vi = cfg.overrides.vi || {};
        hydrateConfig();
        applyTranslations(currentLang);
      }
    } catch (_) {
      // Fail silently and keep local/default config.js
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateConfig();
    setupLangButtons();
    setupMobileMenu();
    setupDeleteAccountForm();
    applyTranslations(currentLang);
    fetchCloudConfigIfAvailable();
  });
})();
