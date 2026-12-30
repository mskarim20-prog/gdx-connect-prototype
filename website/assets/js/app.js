/* GDX-Connect Interactive Engine — Shared Shell, i18n, Mega Menu, Spotlight, Carousel, FAQ, Demo Forms */
(function () {
  const SVG = {
    chevDown: '<svg class="chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 6l4 4 4-4"/></svg>',
    arrowRight: '<svg class="dir-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 3.5L10.5 8 6 12.5"/></svg>',
    arrowLeft: '<svg class="dir-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M10 3.5L5.5 8 10 12.5"/></svg>',
    arrowUp: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3.5 10L8 5.5 12.5 10"/></svg>',
    menu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    user: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="5.2" r="2.7"/><path d="M3 13.5c.8-2.4 2.8-3.5 5-3.5s4.2 1.1 5 3.5"/></svg>',
    phone: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    cam: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
    shield: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
    users: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    lock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    layers: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    home: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    store: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 9l1-5h16l1 5"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/></svg>',
    box: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>',
    mail: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>'
  };

  function getCurrentPage() {
    const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    return file || "index.html";
  }

  function getInitialLang() {
    const params = new URLSearchParams(location.search);
    const q = params.get("lang");
    if (q && window.GDX_I18N[q]) {
      localStorage.setItem("gdx_lang", q);
      return q;
    }
    const saved = localStorage.getItem("gdx_lang");
    return (saved && window.GDX_I18N[saved]) ? saved : "ar";
  }

  function buildHeader() {
    const page = getCurrentPage();
    const is = (p) => page === p ? "active" : "";
    return `
    <div class="utility-bar">
      <div class="container utility-bar__inner">
        <span class="utility-item">
          <span data-i18n="util_country">البلد:</span>
          <span class="utility-flag" aria-hidden="true">🇩🇿</span>
          <strong style="color:#f5f5f7;font-weight:500" data-i18n="util_algeria">الجزائر</strong>
        </span>
        <div class="lang-switcher" id="langSwitcher">
          <button type="button" class="lang-btn" id="langBtn" aria-expanded="false" aria-haspopup="true">
            <span data-i18n="util_lang">اللغة:</span>
            <strong id="langCurrentCode">Ar</strong>
            ${SVG.chevDown}
          </button>
          <div class="lang-menu" role="menu">
            <button type="button" class="lang-option" data-set-lang="ar" role="menuitem"><span>العربية</span><small>AR</small></button>
            <button type="button" class="lang-option" data-set-lang="fr" role="menuitem"><span>Français</span><small>FR</small></button>
            <button type="button" class="lang-option" data-set-lang="en" role="menuitem"><span>English</span><small>EN</small></button>
          </div>
        </div>
        <a href="partners.html" class="utility-item">
          ${SVG.user}
          <span data-i18n="util_partner">بوابة المركّبين</span>
        </a>
      </div>
    </div>

    <header class="site-header" id="siteHeader">
      <div class="container site-header__inner">
        <a href="index.html" class="brand-logo" aria-label="GDX-Connect Home">
          <img src="assets/brand/gdx-shield.svg" alt="GDX-Connect Shield" width="30" height="30">
          <span class="brand-logo__text">
            <span class="brand-logo__gdx">GDX</span><span class="brand-logo__dash">-</span><span class="brand-logo__connect">Connect</span>
          </span>
        </a>

        <nav class="main-nav" aria-label="Main Navigation">
          <div class="nav-item has-mega">
            <a href="features.html" class="nav-link ${is('features.html')}" data-mega-toggle>
              <span data-i18n="nav_features">التطبيق والمزايا</span>
              ${SVG.chevDown}
            </a>
            <div class="mega-menu">
              <div class="container mega-grid">
                <div>
                  <div class="mega-col__title" data-i18n="mm_core_title">القدرات الأساسية</div>
                  <div class="mega-links">
                    <a class="mega-link" href="features.html#alassas">
                      <span class="mega-link__icon">${SVG.phone}</span>
                      <span><span class="mega-link__title" data-i18n="mm_alassas_t">العسّاس — المكالمة الفورية</span><span class="mega-link__desc" data-i18n="mm_alassas_d">كاميرا مسلّحة ترصد تسلّلاً وتتصل بك بالفيديو المباشر فوراً</span></span>
                    </a>
                    <a class="mega-link" href="features.html#cctv">
                      <span class="mega-link__icon">${SVG.cam}</span>
                      <span><span class="mega-link__title" data-i18n="mm_cctv_t">المراقبة بالفيديو والتسجيلات</span><span class="mega-link__desc" data-i18n="mm_cctv_d">بث مباشر سريع وتشغيل تسجيلات 24 ساعة في واجهة واحدة</span></span>
                    </a>
                    <a class="mega-link" href="features.html#alarm">
                      <span class="mega-link__icon">${SVG.shield}</span>
                      <span><span class="mega-link__title" data-i18n="mm_alarm_t">إدارة أنظمة الإنذار (Apollo)</span><span class="mega-link__desc" data-i18n="mm_alarm_d">تسليح وفك تسليح عن بُعد مع ربط الإنذار بالكاميرا الأقرب</span></span>
                    </a>
                    <a class="mega-link" href="features.html#roles">
                      <span class="mega-link__icon">${SVG.users}</span>
                      <span><span class="mega-link__title" data-i18n="mm_roles_t">الصلاحيات والعائلة والفريق</span><span class="mega-link__desc" data-i18n="mm_roles_d">مالك، مسيّر، مشاهد، وتقني — تحكّم كامل وإلغاء فوري</span></span>
                    </a>
                  </div>
                </div>
                <div>
                  <div class="mega-col__title" data-i18n="mm_arch_title">البنية والتوافق</div>
                  <div class="mega-links">
                    <a class="mega-link" href="features.html#architecture">
                      <span class="mega-link__icon">${SVG.lock}</span>
                      <span><span class="mega-link__title" data-i18n="mm_noport_t">بلا Port Forwarding وبلا صندوق إضافي</span><span class="mega-link__desc" data-i18n="mm_noport_d">جهاز التسجيل يتصل تلقائياً بسيرفر المنصة بأمان</span></span>
                    </a>
                    <a class="mega-link" href="features.html#compatibility">
                      <span class="mega-link__icon">${SVG.layers}</span>
                      <span><span class="mega-link__title" data-i18n="mm_brands_t">توافق Dahua وHikvision وUniview وApollo</span><span class="mega-link__desc" data-i18n="mm_brands_d">يعمل مع تجهيزاتك القائمة بعد فحص التوافق</span></span>
                    </a>
                    <a class="mega-link" href="features.html#tiers">
                      <span class="mega-link__icon">${SVG.shield}</span>
                      <span><span class="mega-link__title" data-i18n="mm_plans_t">أمثلة الباقات (توضيحية)</span><span class="mega-link__desc" data-i18n="mm_plans_d">هيكلة مرنة للمنازل والمحلات وتعدد المواقع</span></span>
                    </a>
                  </div>
                </div>
                <div class="mega-feature-card">
                  <div>
                    <img src="assets/img/hero-cctv.jpg" alt="GDX-Connect CCTV" loading="lazy">
                    <h4 data-i18n="mm_card_t">فخرة امتلاك تطبيقك الأمني</h4>
                    <p data-i18n="mm_card_d">تطبيق جزائري مصمّم لأصحاب المنازل والمحلات والمستودعات — ثلاث لغات وواجهة فائقة الوضوح.</p>
                  </div>
                  <a href="features.html" class="btn btn-primary btn-sm" data-i18n="mm_card_btn">استكشف كل المزايا</a>
                </div>
              </div>
            </div>
          </div>

          <div class="nav-item has-mega">
            <a href="solutions.html" class="nav-link ${is('solutions.html')}" data-mega-toggle>
              <span data-i18n="nav_solutions">الحلول</span>
              ${SVG.chevDown}
            </a>
            <div class="mega-menu">
              <div class="container mega-grid">
                <div>
                  <div class="mega-col__title" data-i18n="mm_sol_title">حسب نوع المكان</div>
                  <div class="mega-links">
                    <a class="mega-link" href="solutions.html#homes">
                      <span class="mega-link__icon">${SVG.home}</span>
                      <span><span class="mega-link__title" data-i18n="mm_home_t">المنازل والفيلات</span><span class="mega-link__desc" data-i18n="mm_home_d">حماية العائلة مع تحويل مكالمة العسّاس تلقائياً عند عدم الرد</span></span>
                    </a>
                    <a class="mega-link" href="solutions.html#shops">
                      <span class="mega-link__icon">${SVG.store}</span>
                      <span><span class="mega-link__title" data-i18n="mm_shop_t">المحلات التجارية</span><span class="mega-link__desc" data-i18n="mm_shop_d">راقب المدخل والصندوق والمخزن من هاتفك أينما كنت</span></span>
                    </a>
                    <a class="mega-link" href="solutions.html#warehouses">
                      <span class="mega-link__icon">${SVG.box}</span>
                      <span><span class="mega-link__title" data-i18n="mm_wh_t">المستودعات والورشات</span><span class="mega-link__desc" data-i18n="mm_wh_d">تسلّح ليلي، إنذار فوري، وتتبّع عدة مواقع بحساب واحد</span></span>
                    </a>
                    <a class="mega-link" href="solutions.html#offices">
                      <span class="mega-link__icon">${SVG.users}</span>
                      <span><span class="mega-link__title" data-i18n="mm_off_t">المكاتب والشركات</span><span class="mega-link__desc" data-i18n="mm_off_d">صلاحيات دقيقة للمدير والموظفين مع سجل أحداث واضح</span></span>
                    </a>
                  </div>
                </div>
                <div>
                  <div class="mega-col__title" data-i18n="mm_pro_title">للمحترفين</div>
                  <div class="mega-links">
                    <a class="mega-link" href="partners.html">
                      <span class="mega-link__icon">${SVG.shield}</span>
                      <span><span class="mega-link__title" data-i18n="mm_part_t">برنامج المركّبين المعتمدين</span><span class="mega-link__desc" data-i18n="mm_part_d">قدّم لزبائنك تجربة تطبيق احترافية مع دور تقني مخصّص للصيانة</span></span>
                    </a>
                    <a class="mega-link" href="support.html">
                      <span class="mega-link__icon">${SVG.lock}</span>
                      <span><span class="mega-link__title" data-i18n="mm_sup_t">فحص التوافق والدعم</span><span class="mega-link__desc" data-i18n="mm_sup_d">تحقّق من موديل مسجّلك أو لوحة الإنذار قبل التركيب</span></span>
                    </a>
                  </div>
                </div>
                <div class="mega-feature-card">
                  <div>
                    <img src="assets/img/sol-home.jpg" alt="GDX-Connect Villa" loading="lazy">
                    <h4 data-i18n="mm_sol_card_t">جاهز لتجربة حية على تجهيزاتك؟</h4>
                    <p data-i18n="mm_sol_card_d">أرسل موديل المسجّل أو نوع الإنذار وسنخبرك بالتوافق ونرتّب لك عرضاً عملياً.</p>
                  </div>
                  <a href="contact.html" class="btn btn-primary btn-sm" data-i18n="mm_sol_card_btn">اطلب عرضاً حياً</a>
                </div>
              </div>
            </div>
          </div>

          <a href="features.html#compatibility" class="nav-link" data-i18n="nav_compat">التوافق</a>
          <a href="partners.html" class="nav-link ${is('partners.html')}" data-i18n="nav_partners">للمركّبين</a>
          <a href="support.html" class="nav-link ${is('support.html')}" data-i18n="nav_support">الدعم والأسئلة</a>
          <a href="contact.html" class="nav-link ${is('contact.html')}" data-i18n="nav_contact">تواصل معنا</a>
        </nav>

        <div class="header-actions">
          <a href="contact.html" class="btn btn-white btn-sm" data-i18n="nav_cta">اطلب عرضاً حياً</a>
          <button type="button" class="hamburger" id="mobileMenuOpen" aria-label="Menu">${SVG.menu}</button>
        </div>
      </div>
    </header>

    <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
      <div class="mobile-drawer__head">
        <a href="index.html" class="brand-logo">
          <img src="assets/brand/gdx-shield.svg" alt="GDX-Connect" width="28" height="28">
          <span class="brand-logo__text"><span class="brand-logo__gdx">GDX</span><span class="brand-logo__dash">-</span><span class="brand-logo__connect">Connect</span></span>
        </a>
        <button type="button" class="hamburger" id="mobileMenuClose" aria-label="Close" style="display:inline-flex">${SVG.close}</button>
      </div>
      <div class="mobile-lang-row">
        <button type="button" class="mobile-lang-pill" data-set-lang="ar">العربية</button>
        <button type="button" class="mobile-lang-pill" data-set-lang="fr">Français</button>
        <button type="button" class="mobile-lang-pill" data-set-lang="en">English</button>
      </div>
      <div class="mobile-nav-list">
        <a href="index.html" class="mobile-nav-link"><span>GDX-Connect</span>${SVG.arrowRight}</a>
        <a href="features.html" class="mobile-nav-link"><span data-i18n="nav_features">التطبيق والمزايا</span>${SVG.arrowRight}</a>
        <a href="solutions.html" class="mobile-nav-link"><span data-i18n="nav_solutions">الحلول</span>${SVG.arrowRight}</a>
        <a href="partners.html" class="mobile-nav-link"><span data-i18n="nav_partners">للمركّبين</span>${SVG.arrowRight}</a>
        <a href="support.html" class="mobile-nav-link"><span data-i18n="nav_support">الدعم والأسئلة</span>${SVG.arrowRight}</a>
        <a href="contact.html" class="mobile-nav-link"><span data-i18n="nav_contact">تواصل معنا</span>${SVG.arrowRight}</a>
      </div>
      <a href="contact.html" class="btn btn-primary" style="width:100%" data-i18n="nav_cta">اطلب عرضاً حياً</a>
    </div>
    `;
  }

  function buildFooter() {
    return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-cols">
          <div>
            <h3 class="footer-col__title" data-i18n="ft_col1">التطبيق والمزايا</h3>
            <ul class="footer-links">
              <li><a href="features.html#alassas" data-i18n="mm_alassas_t">العسّاس — المكالمة الفورية</a></li>
              <li><a href="features.html#cctv" data-i18n="mm_cctv_t">المراقبة بالفيديو والتسجيلات</a></li>
              <li><a href="features.html#alarm" data-i18n="mm_alarm_t">إدارة أنظمة الإنذار (Apollo)</a></li>
              <li><a href="features.html#roles" data-i18n="mm_roles_t">الصلاحيات والعائلة والفريق</a></li>
              <li><a href="features.html#compatibility" data-i18n="ft_compat">التوافق مع الأجهزة</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-col__title" data-i18n="ft_col2">الحلول</h3>
            <ul class="footer-links">
              <li><a href="solutions.html#homes" data-i18n="mm_home_t">المنازل والفيلات</a></li>
              <li><a href="solutions.html#shops" data-i18n="mm_shop_t">المحلات التجارية</a></li>
              <li><a href="solutions.html#warehouses" data-i18n="mm_wh_t">المستودعات والورشات</a></li>
              <li><a href="solutions.html#offices" data-i18n="mm_off_t">المكاتب والشركات</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-col__title" data-i18n="ft_col3">الدعم</h3>
            <ul class="footer-links">
              <li><a href="support.html#faq" data-i18n="ft_faq">الأسئلة الشائعة</a></li>
              <li><a href="support.html#security" data-i18n="ft_privacy">الخصوصية والأمان</a></li>
              <li><a href="features.html#compatibility" data-i18n="ft_compat">التوافق مع الأجهزة</a></li>
              <li><a href="contact.html" data-i18n="nav_cta">اطلب عرضاً حياً</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-col__title" data-i18n="ft_col4">للشركاء</h3>
            <ul class="footer-links">
              <li><a href="partners.html" data-i18n="mm_part_t">برنامج المركّبين المعتمدين</a></li>
              <li><a href="partners.html#apply" data-i18n="cta_2_btn">انضم كشريك</a></li>
              <li><a href="features.html#roles" data-i18n="mm_roles_t">الصلاحيات والعائلة والفريق</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-col__title" data-i18n="ft_col5">عن GDX-Connect</h3>
            <ul class="footer-links">
              <li><a href="index.html">GDX-Connect</a></li>
              <li><a href="features.html#tiers" data-i18n="mm_plans_t">أمثلة الباقات (توضيحية)</a></li>
              <li><a href="contact.html" data-i18n="nav_contact">تواصل معنا</a></li>
              <li><a href="design-spec.html" data-i18n="ft_dev_link">دليل التصميم للمطوّر (منصف)</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-mid">
          <div class="footer-trust">
            <a href="index.html" class="brand-logo" style="margin-bottom:6px">
              <img src="assets/brand/gdx-shield.svg" alt="GDX-Connect" width="26" height="26">
              <span class="brand-logo__text"><span class="brand-logo__gdx">GDX</span><span class="brand-logo__dash">-</span><span class="brand-logo__connect">Connect</span></span>
            </a>
            <span class="footer-trust__label" data-i18n="ft_trust_t">مصمّم خصيصاً للسوق الجزائري</span>
            <span class="footer-trust__sub" data-i18n="ft_trust_d">دعم كامل للعربية والفرنسية والإنجليزية · متاح قريباً على أندرويد (Android).</span>
          </div>

          <div>
            <div class="footer-col__title" style="margin-bottom:6px" data-i18n="ft_contact_t">التواصل الرسمي</div>
            <a href="mailto:gdxconnect.dz@gmail.com" class="footer-contact-link">
              ${SVG.mail}
              <span style="direction:ltr">gdxconnect.dz@gmail.com</span>
            </a>
          </div>

          <div style="display:flex;justify-content:flex-end;gap:12px;flex-wrap:wrap">
            <a href="contact.html" class="btn btn-primary btn-sm" data-i18n="nav_cta">اطلب عرضاً حياً</a>
            <a href="partners.html" class="btn btn-outline btn-sm" data-i18n="cta_2_btn">انضم كشريك</a>
          </div>
        </div>

        <div class="footer-bottom">
          <div class="footer-bottom__links">
            <span>🇩🇿 <span data-i18n="util_algeria">الجزائر</span></span>
            <span data-i18n="ft_copy">© 2026 GDX-Connect. جميع الحقوق محفوظة.</span>
            <span class="mockup-note" data-i18n="ft_mockup">نموذج تصميمي تجريبي للعرض والتطوير — Design Mockup</span>
            <a href="design-spec.html" style="color:var(--text-secondary)" data-i18n="ft_dev_link">دليل التصميم للمطوّر (منصف)</a>
          </div>
          <button type="button" class="back-to-top" id="backToTop" aria-label="Back to top">${SVG.arrowUp}</button>
        </div>
      </div>
    </footer>
    `;
  }

  
  function isolateLatin(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const re = /[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9@._+\-]*(?:(?:\s*[·+\/×]\s*|\s+)[A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9@._+\-]*)*/g;
    for (const node of nodes) {
      const parent = node.parentElement;
      if (!parent) continue;
      if (parent.closest("bdi, script, style, textarea, .brand-logo__text")) continue;
      const text = node.nodeValue;
      if (!text || !/[A-Za-z]/.test(text)) continue;
      const frag = document.createDocumentFragment();
      let last = 0;
      let m;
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

  function applyLang(lang) {
    const dict = window.GDX_I18N[lang] || window.GDX_I18N.ar;
    document.documentElement.lang = lang;
    document.documentElement.dir = dict._dir;
    localStorage.setItem("gdx_lang", lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    const pageTitleKey = document.body.getAttribute("data-title-key");
    if (pageTitleKey && dict[pageTitleKey]) document.title = dict[pageTitleKey];

    const codeEl = document.getElementById("langCurrentCode");
    if (codeEl) codeEl.textContent = dict._langCode;

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-set-lang") === lang);
    });
    if (dict._dir === "rtl") isolateLatin(document.body);
  }

  function initShell() {
    const headerMount = document.getElementById("siteHeaderMount");
    const footerMount = document.getElementById("siteFooterMount");
    if (headerMount) headerMount.innerHTML = buildHeader();
    if (footerMount) footerMount.innerHTML = buildFooter();

    // Language switcher
    const switcher = document.getElementById("langSwitcher");
    const langBtn = document.getElementById("langBtn");
    if (langBtn && switcher) {
      langBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = switcher.classList.toggle("open");
        langBtn.setAttribute("aria-expanded", String(open));
      });
    }

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLang(btn.getAttribute("data-set-lang"));
        if (switcher) switcher.classList.remove("open");
      });
    });

    // Mega menu hover & click
    const megaItems = document.querySelectorAll(".nav-item.has-mega");
    megaItems.forEach((item) => {
      let timer;
      item.addEventListener("mouseenter", () => {
        clearTimeout(timer);
        megaItems.forEach((o) => { if (o !== item) o.classList.remove("open"); });
        item.classList.add("open");
      });
      item.addEventListener("mouseleave", () => {
        timer = setTimeout(() => item.classList.remove("open"), 160);
      });
      const toggle = item.querySelector("[data-mega-toggle]");
      if (toggle) {
        toggle.addEventListener("click", (e) => {
          if (window.innerWidth > 1080 && !item.classList.contains("open")) {
            e.preventDefault();
            megaItems.forEach((o) => o.classList.remove("open"));
            item.classList.add("open");
          }
        });
      }
    });

    document.addEventListener("click", (e) => {
      if (switcher && !switcher.contains(e.target)) switcher.classList.remove("open");
      megaItems.forEach((item) => { if (!item.contains(e.target)) item.classList.remove("open"); });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (switcher) switcher.classList.remove("open");
        megaItems.forEach((item) => item.classList.remove("open"));
        const drawer = document.getElementById("mobileDrawer");
        if (drawer) drawer.classList.remove("open");
      }
    });

    // Mobile drawer
    const drawer = document.getElementById("mobileDrawer");
    const openBtn = document.getElementById("mobileMenuOpen");
    const closeBtn = document.getElementById("mobileMenuClose");
    if (openBtn && drawer) {
      openBtn.addEventListener("click", () => {
        drawer.classList.add("open");
        drawer.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
    }
    if (closeBtn && drawer) {
      closeBtn.addEventListener("click", () => {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      });
    }

    // Sticky header scroll state
    const header = document.getElementById("siteHeader");
    if (header) {
      window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 36);
      }, { passive: true });
    }

    // Back to top
    const btt = document.getElementById("backToTop");
    if (btt) {
      btt.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
  }

  function initSpotlight() {
    const items = document.querySelectorAll(".spotlight-item");
    const slides = document.querySelectorAll(".spotlight-slide");
    if (!items.length || !slides.length) return;
    let current = 0;
    let timer;

    function activate(idx) {
      current = idx % items.length;
      items.forEach((it, i) => it.classList.toggle("active", i === current));
      slides.forEach((sl, i) => sl.classList.toggle("active", i === current));
    }

    items.forEach((it, i) => {
      it.addEventListener("click", () => {
        activate(i);
        clearInterval(timer);
        timer = setInterval(() => activate(current + 1), 6500);
      });
    });

    activate(0);
    timer = setInterval(() => activate(current + 1), 6500);
  }

  function initCarousel() {
    const track = document.getElementById("appCarousel");
    const prev = document.getElementById("carPrev");
    const next = document.getElementById("carNext");
    if (!track || !prev || !next) return;

    const step = () => (window.innerWidth < 640 ? 280 : 340);
    prev.addEventListener("click", () => {
      const dir = document.documentElement.dir === "rtl" ? 1 : -1;
      track.scrollBy({ left: dir * step(), behavior: "smooth" });
    });
    next.addEventListener("click", () => {
      const dir = document.documentElement.dir === "rtl" ? -1 : 1;
      track.scrollBy({ left: dir * step(), behavior: "smooth" });
    });
  }

  function initFaq() {
    document.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const wasOpen = item.classList.contains("open");
        document.querySelectorAll(".faq-item").forEach((el) => el.classList.remove("open"));
        if (!wasOpen) item.classList.add("open");
      });
    });
  }

  function initDemoForms() {
    document.querySelectorAll("form[data-demo-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fb = form.querySelector(".form-feedback");
        if (fb) {
          fb.classList.add("show");
          fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });
  }

  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    els.forEach((e) => io.observe(e));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initShell();
    applyLang(getInitialLang());
    initSpotlight();
    initCarousel();
    initFaq();
    initDemoForms();
    initReveal();
  });
})();
