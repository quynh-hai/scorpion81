(function () {
  const AUTH_STORAGE_KEY = "scorpion81_sb_session";

  const adminCopy = {
    en: {
      breadcrumb: "Admin Settings",
      eyebrow: "Site Configuration Studio",
      title: "Admin Settings",
      subtitle:
        "Edit brand info, contact email, app listings, and store links. Publish live to Supabase Cloud or export config.js as backup.",
      statusDefault: "Using default config.js",
      statusOverride: "Live preview overrides active",
      statusCloud: "Connected · Cloud live",
      statusSetupNeeded: "Supabase not connected yet (local mode)",
      infoNoteLocal:
        "<strong>Real login not connected yet:</strong> Paste your Supabase Project URL and anon key into <code>assets/js/supabase-config.js</code> (and run <code>supabase/schema.sql</code>) to enable real Email/Password login and live cloud publishing. Right now, changes save locally in this browser for previewing.",
      infoNoteCloud:
        "<strong>Signed in as admin:</strong> Clicking <strong>Publish Live (Cloud)</strong> saves directly to Supabase Postgres and updates the live website for every visitor.",
      loginTitle: "Admin Sign In",
      loginSubtitle:
        "Sign in with your authorized Supabase admin account to edit and publish live website settings.",
      lblLoginEmail: "Admin Email",
      lblLoginPassword: "Password",
      btnLogin: "Sign In",
      btnLogout: "Sign out",
      loginFailed: "Sign in failed. Please check your email and password.",
      notAdminError:
        "Signed in, but this email is not listed in the public.admin_users table.",
      tabGeneral: "Brand & General",
      tabContent: "Content (EN / VI)",
      tabApps: "Apps Manager",
      tabExport: "Export & Publish",
      genHeading: "Brand & General Settings",
      genSub: "Core identity, contact email, repository URL, and legal update date.",
      lblBrand: "Developer / Brand Name",
      lblEmail: "Support Email",
      hintEmail: "Used on Support, Terms, Privacy, and Delete Account pages.",
      lblGithub: "GitHub Repository URL",
      lblUpdated: "Policy Last Updated Date",
      lblLang: "Default Language (fallback)",
      previewHeading: "Quick Preview Pages",
      cntHeading: "Content Overrides (EN / VI)",
      cntSub: "Leave any field blank to keep the default built-in text.",
      appsHeading: "Apps Manager",
      appsSub: "Manage app cards on the Home page, store buttons, and account deletion options.",
      addApp: "+ Add App",
      removeApp: "Remove",
      expHeading: "Export & Publish",
      expSub: "Generate assets/js/config.js as a static backup or commit it directly to GitHub.",
      btnDownload: "Download config.js",
      btnCopy: "Copy config.js",
      btnExportJson: "Export JSON",
      lblImportJson: "Import JSON",
      btnSaveCloud: "Publish Live (Cloud)",
      btnSave: "Save Preview",
      btnOpenHome: "Open Home ↗",
      btnReset: "Reset to defaults",
      toastSaved: "Saved! Live preview updated across all pages.",
      toastCloudSaved: "Published live to Supabase! All visitors will see this update.",
      toastCloudError: "Failed to save to Supabase. Check console and RLS policies.",
      toastReset: "Reset to default config.js.",
      toastCopied: "Copied config.js to clipboard!",
      toastDownloaded: "Downloaded config.js",
      toastImported: "Imported JSON config! Click Save to apply.",
      toastInvalidJson: "Invalid JSON file.",
      confirmReset: "Reset all local overrides and restore default config.js?",
      confirmDeleteApp: "Remove this app from the list?",
    },
    vi: {
      breadcrumb: "Quản trị cài đặt",
      eyebrow: "Cấu hình trang web",
      title: "Quản trị cài đặt",
      subtitle:
        "Chỉnh sửa tên thương hiệu, email hỗ trợ, danh sách app và link kho ứng dụng. Lưu trực tuyến lên Supabase Cloud hoặc xuất config.js để sao lưu.",
      statusDefault: "Đang dùng config.js mặc định",
      statusOverride: "Đang bật bản xem trước cục bộ",
      statusCloud: "Đã kết nối · Cloud trực tuyến",
      statusSetupNeeded: "Chưa kết nối Supabase (chế độ local)",
      infoNoteLocal:
        "<strong>Chưa bật đăng nhập thật:</strong> Hãy điền Project URL và anon key của Supabase vào <code>assets/js/supabase-config.js</code> (và chạy <code>supabase/schema.sql</code>) để kích hoạt đăng nhập Email/Mật khẩu thật và lưu trực tuyến. Hiện tại các thay đổi vẫn lưu xem trước cục bộ trên trình duyệt này.",
      infoNoteCloud:
        "<strong>Đã đăng nhập admin:</strong> Bấm <strong>Lưu trực tuyến (Cloud)</strong> để ghi thẳng lên Supabase Postgres và cập nhật ngay cho mọi người dùng truy cập web.",
      loginTitle: "Đăng nhập Quản trị",
      loginSubtitle:
        "Đăng nhập bằng tài khoản admin Supabase đã được cấp quyền để chỉnh sửa và cập nhật trang web trực tuyến.",
      lblLoginEmail: "Email quản trị",
      lblLoginPassword: "Mật khẩu",
      btnLogin: "Đăng nhập",
      btnLogout: "Đăng xuất",
      loginFailed: "Đăng nhập thất bại. Vui lòng kiểm tra email và mật khẩu.",
      notAdminError:
        "Đăng nhập thành công nhưng email này chưa có trong bảng public.admin_users.",
      tabGeneral: "Thương hiệu & Chung",
      tabContent: "Nội dung (EN / VI)",
      tabApps: "Quản lý App",
      tabExport: "Xuất & Phát hành",
      genHeading: "Cài đặt thương hiệu & thông tin chung",
      genSub: "Tên nhà phát triển, email hỗ trợ, link GitHub và ngày cập nhật điều khoản.",
      lblBrand: "Tên nhà phát triển / Thương hiệu",
      lblEmail: "Email hỗ trợ",
      hintEmail: "Hiển thị tự động ở trang Hỗ trợ, Điều khoản, Bảo mật và Xóa tài khoản.",
      lblGithub: "Đường dẫn repo GitHub",
      lblUpdated: "Ngày cập nhật chính sách",
      lblLang: "Ngôn ngữ mặc định (dự phòng)",
      previewHeading: "Mở nhanh các trang để xem trước",
      cntHeading: "Ghi đè nội dung (EN / VI)",
      cntSub: "Để trống nếu bạn muốn giữ nguyên nội dung mặc định có sẵn.",
      appsHeading: "Quản lý danh sách ứng dụng",
      appsSub: "Quản lý thẻ app ở trang chủ, nút App Store / Google Play và tùy chọn xóa tài khoản.",
      addApp: "+ Thêm App",
      removeApp: "Xóa",
      expHeading: "Xuất & Phát hành",
      expSub: "Tạo file assets/js/config.js để sao lưu tĩnh hoặc commit lên GitHub.",
      btnDownload: "Tải config.js",
      btnCopy: "Copy config.js",
      btnExportJson: "Xuất JSON",
      lblImportJson: "Nhập JSON",
      btnSaveCloud: "Lưu trực tuyến (Cloud)",
      btnSave: "Lưu xem trước",
      btnOpenHome: "Mở trang chủ ↗",
      btnReset: "Khôi phục mặc định",
      toastSaved: "Đã lưu! Bạn có thể xem trước ngay trên mọi trang.",
      toastCloudSaved: "Đã lưu trực tuyến lên Supabase! Mọi người dùng sẽ thấy bản mới.",
      toastCloudError: "Lưu lên Supabase thất bại. Kiểm tra lại cấu hình hoặc quyền RLS.",
      toastReset: "Đã khôi phục về config.js mặc định.",
      toastCopied: "Đã copy nội dung config.js!",
      toastDownloaded: "Đã tải file config.js",
      toastImported: "Đã nhập JSON! Bấm Lưu để áp dụng.",
      toastInvalidJson: "File JSON không hợp lệ.",
      confirmReset: "Xóa toàn bộ chỉnh sửa xem trước và quay lại config.js mặc định?",
      confirmDeleteApp: "Xóa ứng dụng này khỏi danh sách?",
    },
  };

  const rt = window.SCORPION81_RUNTIME;
  if (!rt) return;

  const sb = rt.getSupabaseConfig ? rt.getSupabaseConfig() : {};
  const sbEnabled = Boolean(rt.isSupabaseConfigured && rt.isSupabaseConfigured());

  let session = loadStoredSession();
  let draft = normalizeConfig(rt.getEffectiveConfig());

  const $ = (id) => document.getElementById(id);

  function c() {
    return adminCopy[rt.getLang()] || adminCopy.en;
  }

  function normalizeConfig(obj) {
    const out = Object.assign({}, rt.getBaseConfig(), obj || {});
    out.overrides = out.overrides || { en: {}, vi: {} };
    out.overrides.en = out.overrides.en || {};
    out.overrides.vi = out.overrides.vi || {};
    out.apps = Array.isArray(out.apps) ? out.apps : [];
    return out;
  }

  function loadStoredSession() {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function saveStoredSession(s) {
    session = s;
    try {
      if (s) localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(s));
      else localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (_) {}
  }

  function sbBaseUrl() {
    return (sb.url || "").replace(/\/+$/, "");
  }

  async function sbSignIn(email, password) {
    const res = await fetch(`${sbBaseUrl()}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: sb.anonKey,
      },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok || !data.access_token) {
      throw new Error(data.error_description || data.msg || "Login failed");
    }
    return data;
  }

  async function sbVerifyAdmin(accessToken) {
    const res = await fetch(`${sbBaseUrl()}/rest/v1/admin_users?select=email`, {
      headers: {
        apikey: sb.anonKey,
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (!res.ok) return false;
    const rows = await res.json();
    return Array.isArray(rows) && rows.length > 0;
  }

  async function sbFetchConfig(accessToken) {
    const table = sb.table || "site_config";
    const rowId = encodeURIComponent(sb.rowId || "default");
    const res = await fetch(
      `${sbBaseUrl()}/rest/v1/${table}?id=eq.${rowId}&select=config,updated_at`,
      {
        headers: {
          apikey: sb.anonKey,
          Authorization: `Bearer ${accessToken || sb.anonKey}`,
        },
      }
    );
    if (!res.ok) return null;
    const rows = await res.json();
    return Array.isArray(rows) && rows[0] ? rows[0].config : null;
  }

  async function sbSaveConfig(configObj) {
    if (!session || !session.access_token) throw new Error("Not signed in");
    const table = sb.table || "site_config";
    const rowId = sb.rowId || "default";
    const res = await fetch(`${sbBaseUrl()}/rest/v1/${table}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: sb.anonKey,
        Authorization: `Bearer ${session.access_token}`,
        Prefer: "resolution=merge-duplicates,return=representation",
      },
      body: JSON.stringify({
        id: rowId,
        config: configObj,
        updated_at: new Date().toISOString(),
        updated_by: (session.user && session.user.email) || "admin",
      }),
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText || `HTTP ${res.status}`);
    }
    return res.json();
  }

  async function sbSignOut() {
    if (session && session.access_token) {
      try {
        await fetch(`${sbBaseUrl()}/auth/v1/logout`, {
          method: "POST",
          headers: {
            apikey: sb.anonKey,
            Authorization: `Bearer ${session.access_token}`,
          },
        });
      } catch (_) {}
    }
    saveStoredSession(null);
  }

  function showToast(msg) {
    const el = $("admin-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  function applyAdminLabels() {
    const t = c();
    const map = {
      "adm-breadcrumb": t.breadcrumb,
      "adm-eyebrow": t.eyebrow,
      "adm-title": t.title,
      "adm-subtitle": t.subtitle,
      "login-title": t.loginTitle,
      "login-subtitle": t.loginSubtitle,
      "lbl-login-email": t.lblLoginEmail,
      "lbl-login-password": t.lblLoginPassword,
      "btn-login-submit": t.btnLogin,
      "btn-logout": t.btnLogout,
      "tab-lbl-general": t.tabGeneral,
      "tab-lbl-content": t.tabContent,
      "tab-lbl-apps": t.tabApps,
      "tab-lbl-export": t.tabExport,
      "gen-heading": t.genHeading,
      "gen-sub": t.genSub,
      "lbl-brand": t.lblBrand,
      "lbl-email": t.lblEmail,
      "hint-email": t.hintEmail,
      "lbl-github": t.lblGithub,
      "lbl-updated": t.lblUpdated,
      "lbl-lang": t.lblLang,
      "preview-heading": t.previewHeading,
      "cnt-heading": t.cntHeading,
      "cnt-sub": t.cntSub,
      "apps-heading": t.appsHeading,
      "apps-sub": t.appsSub,
      "btn-add-app": t.addApp,
      "exp-heading": t.expHeading,
      "exp-sub": t.expSub,
      "btn-download-config": t.btnDownload,
      "btn-copy-config": t.btnCopy,
      "btn-export-json": t.btnExportJson,
      "lbl-import-json": t.lblImportJson,
      "btn-save-cloud": t.btnSaveCloud,
      "btn-save-local": t.btnSave,
      "btn-open-home": t.btnOpenHome,
      "btn-reset-local": t.btnReset,
    };
    Object.keys(map).forEach((id) => {
      const el = $(id);
      if (el) el.textContent = map[id];
    });
    const note = $("adm-info-note");
    if (note) {
      note.innerHTML = sbEnabled && session ? t.infoNoteCloud : t.infoNoteLocal;
    }
    updateStatusBadge();
  }

  function updateStatusBadge() {
    const badge = $("adm-status-badge");
    if (!badge) return;
    if (sbEnabled && session) {
      badge.textContent = c().statusCloud;
      badge.className = "badge badge-green";
    } else if (sbEnabled && !session) {
      badge.textContent = c().loginTitle;
      badge.className = "badge badge-blue";
    } else if (rt.hasLocalOverride()) {
      badge.textContent = c().statusOverride;
      badge.className = "badge badge-orange";
    } else {
      badge.textContent = c().statusSetupNeeded;
      badge.className = "badge badge-orange";
    }
  }

  function setViewMode() {
    const loginCard = $("admin-login-card");
    const appShell = $("admin-app-shell");
    const logoutBtn = $("btn-logout");
    const cloudSaveBtn = $("btn-save-cloud");
    const localSaveBtn = $("btn-save-local");

    if (sbEnabled && !session) {
      loginCard.style.display = "block";
      appShell.style.display = "none";
      logoutBtn.style.display = "none";
    } else {
      loginCard.style.display = "none";
      appShell.style.display = "block";
      logoutBtn.style.display = sbEnabled && session ? "inline-flex" : "none";
      cloudSaveBtn.style.display = sbEnabled && session ? "inline-flex" : "none";
      localSaveBtn.className =
        sbEnabled && session ? "btn btn-secondary btn-sm" : "btn btn-primary btn-sm";
    }
    updateStatusBadge();
    applyAdminLabels();
  }

  function generateConfigJs(obj) {
    return `/**
 * Central configuration for the ${obj.brandName || "Scorpion81"} developer website.
 * Generated via /admin/ Studio.
 */
window.SCORPION81_CONFIG = ${JSON.stringify(obj, null, 2)};
`;
  }

  function syncDraftFromFields() {
    draft.brandName = ($("cfg-brand").value || "").trim() || "Scorpion81";
    draft.supportEmail = ($("cfg-email").value || "").trim();
    draft.githubUrl = ($("cfg-github").value || "").trim();
    draft.lastUpdated = $("cfg-updated").value || draft.lastUpdated;
    draft.defaultLang = $("cfg-lang").value === "vi" ? "vi" : "en";

    draft.overrides.en = {
      homeEyebrow: ($("ovr-en-eyebrow").value || "").trim(),
      homeSubtitle: ($("ovr-en-subtitle").value || "").trim(),
      supportResponse: ($("ovr-en-response").value || "").trim(),
    };
    draft.overrides.vi = {
      homeEyebrow: ($("ovr-vi-eyebrow").value || "").trim(),
      homeSubtitle: ($("ovr-vi-subtitle").value || "").trim(),
      supportResponse: ($("ovr-vi-response").value || "").trim(),
    };

    const preview = $("config-code-preview");
    if (preview) preview.textContent = generateConfigJs(draft);
  }

  function populateFieldsFromDraft() {
    $("cfg-brand").value = draft.brandName || "";
    $("cfg-email").value = draft.supportEmail || "";
    $("cfg-github").value = draft.githubUrl || "";
    $("cfg-updated").value = draft.lastUpdated || "";
    $("cfg-lang").value = draft.defaultLang || "en";

    $("ovr-en-eyebrow").value = draft.overrides.en.homeEyebrow || "";
    $("ovr-en-subtitle").value = draft.overrides.en.homeSubtitle || "";
    $("ovr-en-response").value = draft.overrides.en.supportResponse || "";
    $("ovr-vi-eyebrow").value = draft.overrides.vi.homeEyebrow || "";
    $("ovr-vi-subtitle").value = draft.overrides.vi.homeSubtitle || "";
    $("ovr-vi-response").value = draft.overrides.vi.supportResponse || "";

    renderAppsEditor();
    const preview = $("config-code-preview");
    if (preview) preview.textContent = generateConfigJs(draft);
  }

  function escapeAttr(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderAppsEditor() {
    const listEl = $("admin-apps-list");
    if (!listEl) return;

    listEl.innerHTML = draft.apps
      .map((app, i) => {
        const iconPreview = app.icon
          ? "../" + app.icon.replace(/^\.?\//, "")
          : "../assets/img/checklist-icon.svg";
        const platforms = Array.isArray(app.platforms) ? app.platforms.join(", ") : "";
        return `
          <div class="admin-app-item" data-index="${i}">
            <div class="admin-app-head">
              <div class="admin-app-title">
                <img src="${escapeAttr(iconPreview)}" alt="" />
                <span>${escapeAttr(app.name || "Untitled App")}</span>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" data-remove-app="${i}" style="color: var(--danger);">${escapeAttr(c().removeApp)}</button>
            </div>
            <div class="form-grid" style="margin-top: 0;">
              <div class="form-row-2">
                <div class="field">
                  <label>App Name</label>
                  <input type="text" data-app-field="name" value="${escapeAttr(app.name)}" />
                </div>
                <div class="field">
                  <label>ID (slug key)</label>
                  <input type="text" data-app-field="id" value="${escapeAttr(app.id)}" />
                </div>
              </div>
              <div class="form-row-2">
                <div class="field">
                  <label>Status</label>
                  <select data-app-field="status">
                    <option value="live" ${app.status === "live" ? "selected" : ""}>Available (live)</option>
                    <option value="beta" ${app.status === "beta" ? "selected" : ""}>Beta</option>
                    <option value="coming_soon" ${app.status === "coming_soon" ? "selected" : ""}>Coming soon</option>
                  </select>
                </div>
                <div class="field">
                  <label>Platforms (comma-separated)</label>
                  <input type="text" data-app-field="platforms" value="${escapeAttr(platforms)}" placeholder="iOS, Android" />
                </div>
              </div>
              <div class="form-row-2">
                <div class="field">
                  <label>App Store URL</label>
                  <input type="url" data-app-field="appStoreUrl" value="${escapeAttr(app.appStoreUrl)}" placeholder="https://apps.apple.com/..." />
                </div>
                <div class="field">
                  <label>Google Play URL</label>
                  <input type="url" data-app-field="playStoreUrl" value="${escapeAttr(app.playStoreUrl)}" placeholder="https://play.google.com/..." />
                </div>
              </div>
              <div class="form-row-2">
                <div class="field">
                  <label>App Page Path</label>
                  <input type="text" data-app-field="slug" value="${escapeAttr(app.slug)}" placeholder="checklist/" />
                </div>
                <div class="field">
                  <label>Privacy Policy Path</label>
                  <input type="text" data-app-field="privacySlug" value="${escapeAttr(app.privacySlug)}" placeholder="checklist/privacy/" />
                </div>
              </div>
              <div class="field">
                <label>Icon Path</label>
                <input type="text" data-app-field="icon" value="${escapeAttr(app.icon)}" placeholder="assets/img/checklist-icon.svg" />
              </div>
              <div class="field">
                <label>Description (EN)</label>
                <textarea data-app-field="descEn">${escapeAttr(app.descEn)}</textarea>
              </div>
              <div class="field">
                <label>Description (VI)</label>
                <textarea data-app-field="descVi">${escapeAttr(app.descVi)}</textarea>
              </div>
              <label class="checkbox-row">
                <input type="checkbox" data-app-field="hasAccount" ${app.hasAccount !== false ? "checked" : ""} />
                <span>App supports user accounts (show in Delete Account page)</span>
              </label>
            </div>
          </div>
        `;
      })
      .join("");

    listEl.querySelectorAll(".admin-app-item").forEach((card) => {
      const idx = Number(card.getAttribute("data-index"));
      card.querySelectorAll("[data-app-field]").forEach((input) => {
        const eventName =
          input.type === "checkbox" || input.tagName === "SELECT" ? "change" : "input";
        input.addEventListener(eventName, () => {
          const field = input.getAttribute("data-app-field");
          if (field === "hasAccount") {
            draft.apps[idx].hasAccount = input.checked;
          } else if (field === "platforms") {
            draft.apps[idx].platforms = input.value
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean);
          } else {
            draft.apps[idx][field] = input.value;
            if (field === "name") {
              const titleSpan = card.querySelector(".admin-app-title span");
              if (titleSpan) titleSpan.textContent = input.value || "Untitled App";
            }
          }
          const preview = $("config-code-preview");
          if (preview) preview.textContent = generateConfigJs(draft);
        });
      });
    });

    listEl.querySelectorAll("[data-remove-app]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!confirm(c().confirmDeleteApp)) return;
        const idx = Number(btn.getAttribute("data-remove-app"));
        draft.apps.splice(idx, 1);
        renderAppsEditor();
        syncDraftFromFields();
      });
    });
  }

  function setupTabs() {
    document.querySelectorAll(".admin-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const name = tab.getAttribute("data-tab");
        document
          .querySelectorAll(".admin-tab")
          .forEach((t) => t.classList.toggle("active", t === tab));
        document.querySelectorAll(".admin-panel").forEach((p) => {
          p.classList.toggle("active", p.id === "panel-" + name);
        });
        if (name === "export") syncDraftFromFields();
      });
    });
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function setupLoginForm() {
    const form = $("admin-login-form");
    const errBox = $("login-error");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errBox.style.display = "none";
      const btn = $("btn-login-submit");
      btn.disabled = true;

      try {
        const email = $("login-email").value.trim();
        const password = $("login-password").value;
        const data = await sbSignIn(email, password);
        const isAdmin = await sbVerifyAdmin(data.access_token);
        if (!isAdmin) {
          throw new Error(c().notAdminError);
        }
        saveStoredSession(data);
        const cloud = await sbFetchConfig(data.access_token);
        if (cloud) {
          draft = normalizeConfig(cloud);
          rt.applyCloudConfig(draft);
        }
        populateFieldsFromDraft();
        setViewMode();
      } catch (err) {
        errBox.textContent = err.message || c().loginFailed;
        errBox.style.display = "block";
      } finally {
        btn.disabled = false;
      }
    });
  }

  async function init() {
    setViewMode();
    setupLoginForm();
    setupTabs();

    if (sbEnabled && session && session.access_token) {
      const valid = await sbVerifyAdmin(session.access_token);
      if (!valid) {
        saveStoredSession(null);
        setViewMode();
      } else {
        const cloud = await sbFetchConfig(session.access_token);
        if (cloud) {
          draft = normalizeConfig(cloud);
          rt.applyCloudConfig(draft);
        }
      }
    }

    populateFieldsFromDraft();

    [
      "cfg-brand",
      "cfg-email",
      "cfg-github",
      "cfg-updated",
      "cfg-lang",
      "ovr-en-eyebrow",
      "ovr-en-subtitle",
      "ovr-en-response",
      "ovr-vi-eyebrow",
      "ovr-vi-subtitle",
      "ovr-vi-response",
    ].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener("input", syncDraftFromFields);
      if (el && el.tagName === "SELECT") el.addEventListener("change", syncDraftFromFields);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setTimeout(() => {
          applyAdminLabels();
          renderAppsEditor();
        }, 0);
      });
    });

    $("btn-logout").addEventListener("click", async () => {
      await sbSignOut();
      setViewMode();
    });

    $("btn-add-app").addEventListener("click", () => {
      draft.apps.push({
        id: "app-" + (draft.apps.length + 1),
        name: "New App",
        slug: "",
        privacySlug: "",
        icon: "assets/img/scorpion81-logo.svg",
        status: "coming_soon",
        hasAccount: false,
        platforms: ["iOS", "Android"],
        appStoreUrl: "",
        playStoreUrl: "",
        descEn: "Short description of your new app.",
        descVi: "Mô tả ngắn về ứng dụng mới của bạn.",
      });
      renderAppsEditor();
      syncDraftFromFields();
    });

    $("btn-save-cloud").addEventListener("click", async () => {
      syncDraftFromFields();
      const btn = $("btn-save-cloud");
      btn.disabled = true;
      try {
        await sbSaveConfig(draft);
        rt.clearLocalOverride();
        rt.applyCloudConfig(draft);
        updateStatusBadge();
        showToast(c().toastCloudSaved);
      } catch (err) {
        console.error(err);
        showToast(c().toastCloudError);
      } finally {
        btn.disabled = false;
      }
    });

    $("btn-save-local").addEventListener("click", () => {
      syncDraftFromFields();
      rt.saveLocalOverride(draft);
      updateStatusBadge();
      showToast(c().toastSaved);
    });

    $("btn-reset-local").addEventListener("click", () => {
      if (!confirm(c().confirmReset)) return;
      rt.clearLocalOverride();
      draft = normalizeConfig(rt.getEffectiveConfig());
      populateFieldsFromDraft();
      updateStatusBadge();
      showToast(c().toastReset);
    });

    $("btn-download-config").addEventListener("click", () => {
      syncDraftFromFields();
      downloadFile(
        "config.js",
        generateConfigJs(draft),
        "application/javascript;charset=utf-8"
      );
      showToast(c().toastDownloaded);
    });

    $("btn-copy-config").addEventListener("click", async () => {
      syncDraftFromFields();
      try {
        await navigator.clipboard.writeText(generateConfigJs(draft));
        showToast(c().toastCopied);
      } catch (_) {
        const preview = $("config-code-preview");
        if (preview) {
          const range = document.createRange();
          range.selectNodeContents(preview);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          document.execCommand("copy");
          sel.removeAllRanges();
          showToast(c().toastCopied);
        }
      }
    });

    $("btn-export-json").addEventListener("click", () => {
      syncDraftFromFields();
      downloadFile(
        "scorpion81-config.json",
        JSON.stringify(draft, null, 2),
        "application/json;charset=utf-8"
      );
    });

    $("input-import-json").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || typeof parsed !== "object") throw new Error("Invalid");
          draft = normalizeConfig(parsed);
          populateFieldsFromDraft();
          showToast(c().toastImported);
        } catch (_) {
          showToast(c().toastInvalidJson);
        }
        e.target.value = "";
      };
      reader.readAsText(file);
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
