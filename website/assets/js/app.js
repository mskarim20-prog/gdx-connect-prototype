/* GDX-Connect Interactive Engine — Shell, i18n, Bidi Isolation, Accessible Tabs, Real-State Form */
(function () {
  // Single configurable form endpoint. Empty on static preview => honest fallback to official email (never fake success).
  window.GDX_FORM_ENDPOINT = window.GDX_FORM_ENDPOINT || "";

  function getConfiguredEndpoint() {
    if (window.GDX_FORM_ENDPOINT) return window.GDX_FORM_ENDPOINT;
    // Allow local-only endpoint override for automated testing of sending/error/success states
    if (location.hostname === "127.0.0.1" || location.hostname === "localhost") {
      const p = new URLSearchParams(location.search).get("endpoint");
      if (p) return p;
    }
    return "";
  }

  function currentPage() {
    const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    return file === "" ? "index.html" : file;
  }

  function getInitialLang() {
    const urlLang = new URLSearchParams(location.search).get("lang");
    if (urlLang && window.GDX_I18N[urlLang]) return urlLang;
    const saved = localStorage.getItem("gdx_lang");
    if (saved && window.GDX_I18N[saved]) return saved;
    return "ar";
  }

  function buildHeader() {
    const page = currentPage();
    const compatHref = page === "index.html" ? "#compatibility" : "index.html#compatibility";
    return `
    <a class="skip-link" href="#main" data-i18n="skip_content">الانتقال إلى المحتوى</a>
    <header class="site-header">
      <div class="container site-header__inner">
        <a href="index.html" class="brand-link" aria-label="GDX-Connect">
          <img src="assets/brand/gdx-official-logo.svg" alt="GDX-Connect" width="231" height="44">
        </a>
        <nav class="primary-nav" aria-label="Primary">
          <a href="features.html" class="nav-link" ${page === "features.html" ? 'aria-current="page"' : ""} data-i18n="nav_app">التطبيق</a>
          <a href="solutions.html" class="nav-link" ${page === "solutions.html" ? 'aria-current="page"' : ""} data-i18n="nav_solutions">الحلول</a>
          <a href="${compatHref}" class="nav-link" data-i18n="nav_compat">التوافق</a>
          <a href="partners.html" class="nav-link" ${page === "partners.html" ? 'aria-current="page"' : ""} data-i18n="nav_partners">للمركّبين</a>
        </nav>
        <div class="header-actions">
          <div class="lang-switch" id="langSwitch">
            <button type="button" class="lang-btn" id="langBtn" aria-haspopup="menu" aria-expanded="false">
              <span id="langCode">AR</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>
            </button>
            <div class="lang-menu" id="langMenu" role="menu">
              <button type="button" class="lang-opt" role="menuitem" data-set-lang="ar"><span>العربية</span><small>AR</small></button>
              <button type="button" class="lang-opt" role="menuitem" data-set-lang="fr"><span>Français</span><small>FR</small></button>
              <button type="button" class="lang-opt" role="menuitem" data-set-lang="en"><span>English</span><small>EN</small></button>
            </div>
          </div>
          <a href="contact.html" class="btn btn-primary btn--sm btn--header-cta" data-i18n="nav_cta">اطلب عرضًا</a>
          <button type="button" class="menu-toggle" id="menuToggle" aria-expanded="false" aria-controls="mobileDrawer" aria-label="Menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </div>
    </header>
    <div class="mobile-drawer" id="mobileDrawer" hidden>
      <a href="features.html" class="mobile-drawer__link" data-i18n="nav_app">التطبيق</a>
      <a href="solutions.html" class="mobile-drawer__link" data-i18n="nav_solutions">الحلول</a>
      <a href="${compatHref}" class="mobile-drawer__link" data-i18n="nav_compat">التوافق</a>
      <a href="partners.html" class="mobile-drawer__link" data-i18n="nav_partners">للمركّبين</a>
      <div class="mobile-drawer__langs">
        <button type="button" class="lang-opt" data-set-lang="ar">العربية</button>
        <button type="button" class="lang-opt" data-set-lang="fr">Français</button>
        <button type="button" class="lang-opt" data-set-lang="en">English</button>
      </div>
      <a href="contact.html" class="btn btn-primary" style="margin-top:8px" data-i18n="hero_cta_primary">اطلب عرضًا على تجهيزاتك</a>
    </div>`;
  }

  function buildFooter() {
    // Commercial footer: Support & Contact included; NO developer design-spec link here.
    return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="brand-link" aria-label="GDX-Connect">
              <img src="assets/brand/gdx-official-logo.svg" alt="GDX-Connect" width="231" height="44" loading="lazy">
            </a>
            <p class="footer-desc" data-i18n="ft_tagline">تطبيق لربط كاميرات المراقبة وأنظمة الإنذار المتوافقة بواجهة واضحة ومقروءة.</p>
          </div>
          <div>
            <h2 class="footer-col__title" data-i18n="ft_col_product">المنتج</h2>
            <ul class="footer-links">
              <li><a href="features.html" data-i18n="nav_app">التطبيق</a></li>
              <li><a href="solutions.html" data-i18n="nav_solutions">الحلول</a></li>
              <li><a href="index.html#compatibility" data-i18n="nav_compat">التوافق</a></li>
            </ul>
          </div>
          <div>
            <h2 class="footer-col__title" data-i18n="ft_col_company">الشراكة والدعم</h2>
            <ul class="footer-links">
              <li><a href="partners.html" data-i18n="ft_partners_portal">برنامج المركّبين</a></li>
              <li><a href="support.html" data-i18n="ft_support">الدعم والأسئلة الشائعة</a></li>
              <li><a href="contact.html" data-i18n="ft_contact">تواصل معنا / طلب عرض حي</a></li>
            </ul>
          </div>
          <div>
            <h2 class="footer-col__title" data-i18n="ft_col_contact">التواصل الرسمي</h2>
            <ul class="footer-links">
              <li><a href="mailto:gdxconnect.dz@gmail.com" dir="ltr" class="ltr-iso">gdxconnect.dz@gmail.com</a></li>
              <li><a href="contact.html" data-i18n="hero_cta_primary">اطلب عرضًا على تجهيزاتك</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span data-i18n="ft_copy">© 2026 GDX-Connect. جميع الحقوق محفوظة.</span>
          <span data-i18n="ft_preview_note">نسخة معاينة تصميمية — Preview</span>
        </div>
      </div>
    </footer>`;
  }

  function isolateLatin(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const re = /[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9@._+\-]*(?:(?:\s*[·+\/×]\s*|\s+)[A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9@._+\-]*)*/g;
    for (const node of nodes) {
      const parent = node.parentElement;
      if (!parent || parent.closest("bdi, script, style, textarea, option, .brand-link, .lang-menu, .lang-btn")) continue;
      const text = node.nodeValue;
      if (!text || !/[A-Za-z]/.test(text)) continue;
      const frag = document.createDocumentFragment();
      let last = 0, m;
      re.lastIndex = 0;
      while ((m = re.exec(text))) {
        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        const bdi = document.createElement("bdi");
        bdi.setAttribute("dir", "ltr");
        bdi.className = "ltr-iso";
        bdi.textContent = m[0];
        frag.appendChild(bdi);
        last = m.index + m[0].length;
      }
      if (last === 0) continue;
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      parent.replaceChild(frag, node);
    }
  }

  let activeLang = "ar";

  function applyLang(lang) {
    activeLang = window.GDX_I18N[lang] ? lang : "ar";
    const dict = window.GDX_I18N[activeLang];
    document.documentElement.lang = activeLang;
    document.documentElement.dir = dict._dir;
    localStorage.setItem("gdx_lang", activeLang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });
    const titleKey = document.body.getAttribute("data-title-key");
    if (titleKey && dict[titleKey]) document.title = dict[titleKey];

    const codeEl = document.getElementById("langCode");
    if (codeEl) codeEl.textContent = dict._code;
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-set-lang") === activeLang);
    });

    // Keep each clause and its own punctuation together in the Arabic hero title.
    document.querySelectorAll('.hero__title[data-i18n="hero_h1"]').forEach((el) => {
      if (activeLang !== "ar") return;
      const text = dict.hero_h1;
      const split = text.indexOf("،");
      if (split < 0) return;
      el.textContent = "";
      [text.slice(0, split + 1), text.slice(split + 1).trim()].forEach((part, i) => {
        if (i) el.appendChild(document.createTextNode(" "));
        const span = document.createElement("span");
        span.className = "hero__clause";
        span.dir = "rtl";
        span.textContent = part;
        el.appendChild(span);
      });
    });

    if (dict._dir === "rtl") isolateLatin(document.body);
  }

  function initShell() {
    const h = document.getElementById("siteHeaderMount");
    const f = document.getElementById("siteFooterMount");
    if (h) h.innerHTML = buildHeader();
    if (f) f.innerHTML = buildFooter();

    const sw = document.getElementById("langSwitch");
    const btn = document.getElementById("langBtn");
    if (sw && btn) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = sw.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
      });
      document.addEventListener("click", () => {
        sw.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      });
      sw.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          sw.classList.remove("open");
          btn.setAttribute("aria-expanded", "false");
          btn.focus();
        }
      });
    }

    document.querySelectorAll("[data-set-lang]").forEach((opt) => {
      opt.addEventListener("click", () => {
        applyLang(opt.getAttribute("data-set-lang"));
        if (sw && btn) {
          sw.classList.remove("open");
          btn.setAttribute("aria-expanded", "false");
        }
      });
    });

    const toggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("mobileDrawer");
    if (toggle && drawer) {
      const closeDrawer = () => {
        drawer.classList.remove("open");
        drawer.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      };
      toggle.addEventListener("click", () => {
        const willOpen = !drawer.classList.contains("open");
        drawer.hidden = !willOpen;
        drawer.classList.toggle("open", willOpen);
        toggle.setAttribute("aria-expanded", String(willOpen));
      });
      drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("open")) {
          closeDrawer();
          toggle.focus();
        }
      });
    }
  }

  function initTabs() {
    document.querySelectorAll('[role="tablist"]').forEach((list) => {
      const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
      const activate = (tab, moveFocus) => {
        tabs.forEach((t) => {
          const on = t === tab;
          t.setAttribute("aria-selected", String(on));
          t.tabIndex = on ? 0 : -1;
          const panel = document.getElementById(t.getAttribute("aria-controls"));
          if (panel) panel.hidden = !on;
        });
        if (moveFocus) tab.focus();
      };
      tabs.forEach((tab, idx) => {
        tab.addEventListener("click", () => activate(tab, false));
        tab.addEventListener("keydown", (e) => {
          const rtl = document.documentElement.dir === "rtl";
          const nextKey = rtl ? "ArrowLeft" : "ArrowRight";
          const prevKey = rtl ? "ArrowRight" : "ArrowLeft";
          if (e.key === nextKey) { e.preventDefault(); activate(tabs[(idx + 1) % tabs.length], true); }
          else if (e.key === prevKey) { e.preventDefault(); activate(tabs[(idx - 1 + tabs.length) % tabs.length], true); }
          else if (e.key === "Home") { e.preventDefault(); activate(tabs[0], true); }
          else if (e.key === "End") { e.preventDefault(); activate(tabs[tabs.length - 1], true); }
        });
      });
    });
  }

  function initFaq() {
    document.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        if (!item) return;
        const open = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
      });
    });
  }

  function initForms() {
    document.querySelectorAll("[data-lead-form]").forEach((form) => {
      const statusBox = form.querySelector("[data-form-status]");
      const submitBtn = form.querySelector('button[type="submit"]');

      const showStatus = (kind, text, extraHtml) => {
        if (!statusBox) return;
        statusBox.className = "form-status is-visible form-status--" + kind;
        statusBox.setAttribute("data-state", kind);
        statusBox.innerHTML = "";
        const p = document.createElement("div");
        p.textContent = text;
        statusBox.appendChild(p);
        if (extraHtml) {
          const wrap = document.createElement("div");
          wrap.className = "form-status__actions";
          wrap.innerHTML = extraHtml;
          statusBox.appendChild(wrap);
        }
      };

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const dict = window.GDX_I18N[activeLang] || window.GDX_I18N.ar;
        const fd = new FormData(form);
        const payload = {
          name: String(fd.get("name") || "").trim(),
          phone: String(fd.get("phone") || "").trim(),
          wilaya: String(fd.get("wilaya") || "").trim(),
          equipment: String(fd.get("equipment") || "").trim(),
          source: form.getAttribute("data-lead-form") || "demo",
          lang: activeLang,
        };

        if (!payload.name || !payload.phone) {
          showStatus("error", dict.form_required_err);
          return;
        }

        const endpoint = getConfiguredEndpoint();
        const summary = [
          "GDX-Connect — Live Demo Request",
          "Name: " + payload.name,
          "Phone: " + payload.phone,
          "Wilaya: " + payload.wilaya,
          "Equipment: " + (payload.equipment || "-"),
        ].join("\n");
        const mailto = "mailto:gdxconnect.dz@gmail.com?subject=" +
          encodeURIComponent("GDX-Connect Live Demo — " + payload.name) +
          "&body=" + encodeURIComponent(summary);

        if (!endpoint) {
          // Honest fallback: never fake success when no backend endpoint is wired
          showStatus(
            "fallback",
            dict.form_fallback,
            `<a class="btn btn-primary btn--sm" href="${mailto}">${dict.form_mailto_btn}</a>
             <button type="button" class="btn btn-secondary btn--sm" data-copy-summary>${dict.form_copy_btn}</button>`
          );
          const copyBtn = statusBox.querySelector("[data-copy-summary]");
          if (copyBtn && navigator.clipboard) {
            copyBtn.addEventListener("click", () => {
              navigator.clipboard.writeText(summary).then(() => { copyBtn.textContent = dict.form_copied; });
            });
          }
          return;
        }

        if (submitBtn) submitBtn.disabled = true;
        showStatus("sending", dict.form_sending);

        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error("HTTP " + res.status);
          form.reset();
          showStatus("success", dict.form_success);
        } catch (_err) {
          showStatus(
            "error",
            dict.form_error,
            `<a class="btn btn-secondary btn--sm" href="${mailto}">${dict.form_mailto_btn}</a>`
          );
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initShell();
    applyLang(getInitialLang());
    initTabs();
    initFaq();
    initForms();
  });
})();
