/* ===== 阿杰站点信息页脚 · 独立版（v5.29.8，从公告栏主脚本 ①–⑦ 完整提取） =====
 * 用法：把本文件全部内容直接粘贴到 Sun-Panel 自定义 JS，或任意网页 </body> 前的 <script> 中。
 * 自包含：已内置 DEFAULT.siteFooter / FONTS / clamp / escHtml 等依赖，无需引入公告栏主脚本。
 * 可选联动：同页若存在公告栏主脚本保存的 ajie_notice_cfg_v5.siteFooter，会自动跟随设置面板的页脚编辑。
 * 注意：如已部署公告栏主脚本（其自带页脚），请勿重复粘贴，以免页脚叠加。
 * 页脚内容/样式默认见下方 DEFAULT.siteFooter；如需修改，改其中的字段即可。
 * 保留：v5.29.5 真实载入耗时 / v5.29.7 链接默认留空 / v5.29.8 手机端链接与图标同行。
 */
(function () {
  var IS_SUN_PANEL = true;
  var DEFAULT = {
    siteFooter: {
      launchDate: '2024-08-16',
      title: '本站已运营',
      showUptime: true,
      showShichen: true,
      showLoadMs: true,
      slogan: '富强· 自由· 平等· 爱国· 民主· 文明· 和谐· 公正· 法治· 敬业· 诚信· 友善',
      link1Text: '阿杰导航栏', link1Url: '',
      link1Icon: 'https://pic1.imgdb.cn/item/695751969cd98f272bf45330.jpg',
      link2Text: '驱动赞助-阿杰导航栏', link2Url: '',
      link3Text: '本站-阿杰美化', link3Url: '',
      fontSize: 15,
      fontFamily: 'system',
      fontCustom: '',
      fontWeight: 400,
      btnStyle: 'default',
      btnBgColor: '',
      btnTextColor: '',
      btnRadius: 4,
      btnBorder: '',
      textColor: '#ffffff',
      accentColor: '#7ee7ff',
      lineHeight: 1.4,
      gap: 15,
      align: 'center',
      bgColor: '',
      radius: 0,
      padding: 8,
      maxWidth: 1000,
      placement: 'footer'
    }
  };
  var FONTS = {
    system: 'inherit',
    yhei: '"Microsoft YaHei","微软雅黑",sans-serif',
    pingfang: '"PingFang SC","苹方",sans-serif',
    heiti: 'SimHei,"黑体",sans-serif',
    songti: 'SimSun,"宋体",serif',
    kaiti: 'KaiTi,"楷体",serif',
    youyuan: 'YouYuan,"幼圆",sans-serif',
    dengxian: 'DengXian,"等线",sans-serif',
    custom: ''
  };
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
      .replace(/\r?\n/g, '<br>');
  }
  var cfg = { showSiteFooter: true, siteFooter: {} };

  /* ===== v5.28.9 / v5.29.0：内置「站点信息页脚」模块（内容 / 样式 / 摆放可自定义并云端同步） ===== */
  var SITE_FOOTER_CSS = [
    '.ajie-sf{color:var(--sf-color,#fff);padding:var(--sf-pad,8px) 0;text-align:var(--sf-align,center);font-family:var(--sf-font,"Noto Sans SC","Microsoft YaHei","Segoe UI",sans-serif) !important;font-weight:var(--sf-weight,normal);font-size:var(--sf-fs,15px);line-height:var(--sf-lh,1.4);width:100%;box-sizing:border-box;background:var(--sf-bg,transparent);border-radius:var(--sf-radius,0px)}',
    '.ajie-sf *{font-family:var(--sf-font,"Noto Sans SC","Microsoft YaHei","Segoe UI",sans-serif) !important;box-sizing:border-box}',
    '.ajie-sf .footer-body{max-width:var(--sf-maxw,1000px);margin:0 auto;padding:0 12px;width:100%}',
    '.ajie-sf .fas,.ajie-sf .fab{margin-right:4px;font-size:16px;vertical-align:-1px;transition:transform .3s ease;font-family:"Font Awesome 6 Free","Font Awesome 6 Brands" !important}',
    '.ajie-sf .custom-icon{width:18px;height:18px;margin-right:4px;vertical-align:-3px;border-radius:2px}',
    '.ajie-sf a{color:var(--sf-color,#fff);text-decoration:none;transition:all .3s ease;margin:0 8px;white-space:nowrap;display:inline-flex;align-items:center}',
    // v5.29.8：覆盖 Sun-Panel 原生 .link-group 的窄屏竖排，并让无跳转链接与 <a> 同对齐（图标与文字同行）
    '.ajie-sf .link-group{display:flex;flex-direction:row;align-items:center;flex-wrap:wrap;justify-content:var(--sf-flex,center);gap:0}',
    '.ajie-sf .link-group .sf-nolink{display:inline-flex;align-items:center;white-space:nowrap;margin:0 8px;color:var(--sf-color,#fff);text-decoration:none;transition:all .3s ease}',
    '.ajie-sf a:hover{color:var(--sf-accent,#7ee7ff);transform:translateY(-2px)}',
    '.ajie-sf .footer-content{display:flex;flex-direction:column;align-items:var(--sf-flex,center);gap:6px;width:100%}',
    '.ajie-sf .top-row,.ajie-sf .middle-row,.ajie-sf .bottom-row{display:flex;justify-content:var(--sf-flex,center);align-items:center;flex-wrap:wrap;width:100%;gap:var(--sf-gap,15px);margin:3px 0}',
    '.ajie-sf .uptime-container{display:flex;align-items:center;justify-content:center;gap:10px}',
    '.ajie-sf .uptime-title{display:inline-flex;align-items:center;font-weight:500}',
    '.ajie-sf .uptime-title .fas{color:var(--sf-accent,#7ee7ff);animation:ajie-sf-heartbeat 1.3s infinite}',
    '@keyframes ajie-sf-heartbeat{0%{transform:scale(1)}15%{transform:scale(1.15)}30%{transform:scale(1)}45%{transform:scale(1.15)}60%{transform:scale(1)}100%{transform:scale(1)}}',
    '.ajie-sf .time-blocks{display:flex;align-items:center;gap:6px}',
    '.ajie-sf .time-block{display:flex;align-items:center;background:rgba(0,0,0,.1);padding:2px 8px;border-radius:4px}',
    '.ajie-sf .time-value{color:var(--sf-accent,#7ee7ff);font-weight:700;font-size:1.1em;margin-right:2px}',
    '.ajie-sf .time-label{font-size:.8em;opacity:.85}',
    '.ajie-sf .time-number{color:var(--sf-accent,#7ee7ff);font-weight:700;margin:0 2px;font-size:1.05em}',
    '.ajie-sf .footer-values{font-size:.95em;opacity:.9;padding:2px 0;text-align:var(--sf-align,center);width:100%}',
    '.ajie-sf .fas.fa-heart{margin:0 2px;color:#ff7eb8;animation:ajie-sf-pulse 1.5s infinite}',
    '@keyframes ajie-sf-pulse{0%{transform:scale(1)}50%{transform:scale(1.1)}100%{transform:scale(1)}}',
    '.ajie-sf .helper-ad{margin-top:3px;padding:2px 0;width:100%;display:flex;justify-content:var(--sf-flex,center)}',
    '.ajie-sf .helper-content{display:inline-flex;align-items:center;background:var(--sf-btn-bg,rgba(0,0,0,.1));color:var(--sf-btn-color,var(--sf-color,#fff));padding:4px 12px;border-radius:var(--sf-btn-radius-helper,20px);border:var(--sf-btn-border,none);flex-wrap:wrap;justify-content:center;max-width:100%}',
    '.ajie-sf .time-block{background:var(--sf-btn-bg,rgba(0,0,0,.1));border-radius:var(--sf-btn-radius,4px);border:var(--sf-btn-border,none);padding:var(--sf-btn-pad,2px 8px)}',
    '.ajie-sf.ajie-sf-btn-pill .link-group a,.ajie-sf.ajie-sf-btn-pill .link-group .sf-nolink,.ajie-sf.ajie-sf-btn-card .link-group a,.ajie-sf.ajie-sf-btn-card .link-group .sf-nolink,.ajie-sf.ajie-sf-btn-custom .link-group a,.ajie-sf.ajie-sf-btn-custom .link-group .sf-nolink{display:inline-flex;align-items:center;padding:var(--sf-btn-pad,4px 12px);background:var(--sf-btn-bg,rgba(0,0,0,.12));color:var(--sf-btn-color,var(--sf-color,#fff));border:var(--sf-btn-border,none);border-radius:var(--sf-btn-radius,20px);margin:0 4px}',
    '.ajie-sf.ajie-sf-btn-pill .link-group a,.ajie-sf.ajie-sf-btn-pill .link-group .sf-nolink{border-radius:20px;--sf-btn-pad:4px 14px}',
    '.ajie-sf.ajie-sf-btn-card .link-group a,.ajie-sf.ajie-sf-btn-card .link-group .sf-nolink{border-radius:6px;--sf-btn-pad:4px 12px;border:var(--sf-btn-border,1px solid rgba(255,255,255,.16))}',
    '.ajie-sf.ajie-sf-btn-minimal .link-group a,.ajie-sf.ajie-sf-btn-minimal .link-group .sf-nolink,.ajie-sf.ajie-sf-btn-minimal .time-block,.ajie-sf.ajie-sf-btn-minimal .helper-content{background:transparent;border:0;padding-left:0;padding-right:0}',
    '.ajie-sf .helper-name{color:var(--sf-accent,#7ee7ff);font-weight:700;font-size:1.1em;letter-spacing:.3px}',
    '.ajie-sf-host.ajie-sf-fixed{position:fixed;left:0;right:0;bottom:0;z-index:99998;background:var(--sf-bg,rgba(10,12,18,.72)) !important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 -2px 14px rgba(0,0,0,.28)}',
    '.ajie-sf-host.ajie-sf-below{position:relative;z-index:1}',
    '@media (max-width:600px){.ajie-sf{font-size:calc(var(--sf-fs,15px) - 1px)}.ajie-sf .uptime-container{flex-direction:column;gap:4px}.ajie-sf .bottom-row{flex-direction:column;gap:6px}.ajie-sf .link-group{flex-direction:row;gap:6px}.ajie-sf .link-group a,.ajie-sf .link-group .sf-nolink{margin:0 3px}.ajie-sf .time-block{margin:3px}}'
  ].join('\n');
  var siteFooterTimer = null, siteFooterMo = null, siteFooterAssets = false;
  var siteFooterBusy = false, siteFooterRendered = null, siteFooterSig = '';
  var siteFooterPreview = null; // 面板内实时预览配置，与已保存 cfg 解耦，避免 DOM 监听把预览还原
  // v5.29.5：载入耗时取页面真实加载耗时（固定值），不再每秒跟着计时器递增
  var siteFooterLoadMs = null, siteFooterLoadHooked = false;
  function measurePageLoadMs() {
    if (siteFooterLoadMs != null) return siteFooterLoadMs;
    try {
      var perf = window.performance;
      if (!perf) return null;
      var ms = 0;
      var navs = perf.getEntriesByType ? perf.getEntriesByType('navigation') : null;
      var nv = (navs && navs.length) ? navs[0] : null;
      if (nv) {
        if (nv.loadEventEnd > 0) ms = nv.loadEventEnd;
        else if (nv.domComplete > 0) ms = nv.domComplete;
      } else if (perf.timing) {
        var tm = perf.timing;
        if (tm.loadEventEnd > 0 && tm.navigationStart > 0) ms = tm.loadEventEnd - tm.navigationStart;
      }
      if (ms > 0) { siteFooterLoadMs = ms; return ms; }
    } catch (eLoad) {}
    return null;
  }
  function fmtPageLoadMs(ms) {
    return ms >= 1000 ? (ms / 1000).toFixed(2) + ' s' : Math.round(ms) + ' ms';
  }
  function sfSafeColor(v, fallback) {
    var c = String(v == null ? '' : v).trim();
    if (!c) return fallback;
    if (/^(#[0-9a-fA-F]{3,8}|rgba?\([0-9.,%\s]+\)|hsla?\([0-9.,%\s]+\)|transparent|[a-zA-Z]{3,20})$/.test(c)) return c;
    return fallback;
  }
  function sfSafeUrl(v, fallback) {
    var u = String(v == null ? '' : v).trim();
    return /^(https?:\/\/|#)/i.test(u) ? u : fallback;
  }
  function mergeSiteFooter(o) {
    var src = (o && typeof o === 'object') ? o : {};
    var d = DEFAULT.siteFooter;
    var sf = {};
    Object.keys(d).forEach(function (k) { sf[k] = Object.prototype.hasOwnProperty.call(src, k) ? src[k] : d[k]; });
    sf.launchDate = /^\d{4}-\d{2}-\d{2}$/.test(String(sf.launchDate)) ? String(sf.launchDate) : d.launchDate;
    sf.title = String(sf.title == null ? '' : sf.title).slice(0, 60);
    sf.slogan = String(sf.slogan == null ? '' : sf.slogan).slice(0, 200);
    sf.fontSize = clamp(Number(sf.fontSize) || d.fontSize, 10, 28);
    sf.fontFamily = Object.prototype.hasOwnProperty.call(FONTS, sf.fontFamily) ? sf.fontFamily : d.fontFamily;
    sf.fontCustom = String(sf.fontCustom == null ? '' : sf.fontCustom).replace(/[;{}<>]/g, '').slice(0, 120);
    sf.fontWeight = clamp(Number(sf.fontWeight) || d.fontWeight, 100, 900);
    sf.btnStyle = (sf.btnStyle === 'pill' || sf.btnStyle === 'card' || sf.btnStyle === 'minimal') ? sf.btnStyle : 'default';
    sf.btnBgColor = sf.btnBgColor ? sfSafeColor(sf.btnBgColor, '') : '';
    sf.btnTextColor = sf.btnTextColor ? sfSafeColor(sf.btnTextColor, '') : '';
    sf.btnRadius = clamp(isFinite(Number(sf.btnRadius)) ? Number(sf.btnRadius) : d.btnRadius, 0, 24);
    sf.btnBorder = /^[0-9a-zA-Z.,%\s()#-]{1,80}$/.test(String(sf.btnBorder || '')) ? String(sf.btnBorder).trim() : '';
    sf.lineHeight = clamp(Number(sf.lineHeight) || d.lineHeight, 1, 2.5);
    sf.gap = clamp(isFinite(Number(sf.gap)) ? Number(sf.gap) : d.gap, 0, 40);
    sf.radius = clamp(isFinite(Number(sf.radius)) ? Number(sf.radius) : d.radius, 0, 24);
    sf.padding = clamp(isFinite(Number(sf.padding)) ? Number(sf.padding) : d.padding, 0, 40);
    sf.maxWidth = clamp(Number(sf.maxWidth) || d.maxWidth, 320, 1600);
    sf.textColor = /^#[0-9a-fA-F]{3,8}$/.test(String(sf.textColor)) ? sf.textColor : d.textColor;
    sf.accentColor = /^#[0-9a-fA-F]{3,8}$/.test(String(sf.accentColor)) ? sf.accentColor : d.accentColor;
    sf.bgColor = sf.bgColor ? sfSafeColor(sf.bgColor, '') : '';
    sf.align = (sf.align === 'left' || sf.align === 'right') ? sf.align : 'center';
    sf.placement = (sf.placement === 'below-bar' || sf.placement === 'fixed-bottom') ? sf.placement : 'footer';
    sf.showUptime = sf.showUptime !== false;
    sf.showShichen = sf.showShichen !== false;
    sf.showLoadMs = sf.showLoadMs !== false;
    ['link1Text','link1Url','link2Text','link2Url','link3Text','link3Url'].forEach(function (k) {
      sf[k] = String(sf[k] == null ? '' : sf[k]).slice(0, 160);
    });
    ['link1Url','link2Url','link3Url'].forEach(function (k) {
      var v = sfSafeUrl(sf[k], d[k]);
      sf[k] = (v === 'https://h.lexar.top:18088') ? '' : v; // v5.29.7：旧内置地址不再作为页脚跳转
    });
    sf.link1Icon = sfSafeUrl(sf.link1Icon, d.link1Icon);
    return sf;
  }
  function buildSiteFooterHtml(sf) {
    var flexAlign = sf.align === 'left' ? 'flex-start' : sf.align === 'right' ? 'flex-end' : 'center';
    var h = '<div class="footer-body"><div class="footer-content" style="align-items:' + flexAlign + '">';
    if (sf.showUptime && sf.title) {
      h += '<div class="top-row"><div class="uptime-container">' +
        '<div class="uptime-title"><span class="fas fa-heart-pulse"></span><span>' + escHtml(sf.title) + '</span></div>' +
        '<div id="day_show_container" class="time-blocks">载入中...</div>' +
        '</div></div>';
    }
    var links = '';
    if (sf.link1Text) {
      var l1 = '<img src="' + escHtml(sf.link1Icon) + '" alt="icon" class="custom-icon">' + escHtml(sf.link1Text);
      links += sf.link1Url
        ? ('<a href="' + escHtml(sf.link1Url) + '" target="_blank" rel="noopener noreferrer">' + l1 + '</a>')
        : ('<span class="sf-nolink">' + l1 + '</span>');
    }
    if (sf.link2Text) {
      var l2 = '<span class="fas fa-code-branch"></span>' + escHtml(sf.link2Text);
      links += sf.link2Url
        ? ('<a href="' + escHtml(sf.link2Url) + '" target="_blank" rel="noopener noreferrer">' + l2 + '</a>')
        : ('<span class="sf-nolink">' + l2 + '</span>');
    }
    if (links) h += '<div class="middle-row"><div class="link-group">' + links + '</div></div>';
    var runtime = '';
    if (sf.showShichen) {
      runtime += '<div class="runtime-block"><span class="fas fa-clock"></span><span>当前时辰：</span>' +
        '<a href="https://www.beijing-time.org/shichen" target="_blank" rel="noopener noreferrer">' +
        '<span id="time_show" class="time-number">载入中...</span></a></div>';
    }
    if (sf.showLoadMs) {
      runtime += '<div class="runtime-block"><span class="fas fa-bolt"></span><span>载入耗时：</span>' +
        '<span id="load_show" class="time-number">载入中...</span></div>';
    }
    if (runtime) h += '<div class="bottom-row">' + runtime + '</div>';
    if (sf.slogan) {
      h += '<div class="footer-values"><span class="fas fa-heart"></span> ' + escHtml(sf.slogan) +
        ' <span class="fas fa-heart"></span></div>';
    }
    if (sf.link3Text) {
      var l3 = '<span class="fas fa-rocket"></span><span class="helper-name">' + escHtml(sf.link3Text) + '</span>';
      h += '<div class="helper-ad">' + (sf.link3Url
        ? ('<a href="' + escHtml(sf.link3Url) + '" target="_blank" rel="noopener noreferrer" class="helper-content">' + l3 + '</a>')
        : ('<span class="helper-content sf-nolink">' + l3 + '</span>')) + '</div>';
    }
    return h + '</div></div>';
  }
  function applySiteFooterStyle(node, sf) {
    var flexAlign = sf.align === 'left' ? 'flex-start' : sf.align === 'right' ? 'flex-end' : 'center';
    var st = node.style;
    st.setProperty('--sf-fs', sf.fontSize + 'px');
    st.setProperty('--sf-color', sf.textColor);
    st.setProperty('--sf-accent', sf.accentColor);
    st.setProperty('--sf-lh', String(sf.lineHeight));
    st.setProperty('--sf-gap', sf.gap + 'px');
    st.setProperty('--sf-align', sf.align);
    st.setProperty('--sf-flex', flexAlign);
    st.setProperty('--sf-bg', sf.bgColor || 'transparent');
    st.setProperty('--sf-radius', sf.radius + 'px');
    st.setProperty('--sf-pad', sf.padding + 'px');
    st.setProperty('--sf-maxw', sf.maxWidth + 'px');
    var fontStack = sf.fontFamily === 'custom' && sf.fontCustom ? sf.fontCustom : (FONTS[sf.fontFamily] || FONTS.system);
    st.setProperty('--sf-font', fontStack === 'inherit' ? '"Noto Sans SC","Microsoft YaHei","Segoe UI",sans-serif' : fontStack);
    st.setProperty('--sf-weight', String(sf.fontWeight));
    if (sf.btnBgColor) st.setProperty('--sf-btn-bg', sf.btnBgColor); else st.removeProperty('--sf-btn-bg');
    if (sf.btnTextColor) st.setProperty('--sf-btn-color', sf.btnTextColor); else st.removeProperty('--sf-btn-color');
    if (sf.btnBorder) st.setProperty('--sf-btn-border', sf.btnBorder); else st.removeProperty('--sf-btn-border');
    st.setProperty('--sf-btn-radius', sf.btnRadius + 'px');
    st.setProperty('--sf-btn-radius-helper', (sf.btnStyle === 'pill' || sf.btnStyle === 'card' || sf.btnStyle === 'custom' || sf.btnBgColor || sf.btnBorder) ? sf.btnRadius + 'px' : '20px');
    if (sf.btnStyle === 'pill' || sf.btnStyle === 'card' || sf.btnBgColor || sf.btnBorder) st.setProperty('--sf-btn-pad', '4px 12px'); else st.removeProperty('--sf-btn-pad');
    node.classList.remove('ajie-sf-btn-default', 'ajie-sf-btn-pill', 'ajie-sf-btn-card', 'ajie-sf-btn-minimal', 'ajie-sf-btn-custom');
    var bstyle = (sf.btnBgColor || sf.btnTextColor || sf.btnBorder) ? 'custom' : sf.btnStyle;
    node.classList.add('ajie-sf-btn-' + bstyle);
  }
  function ensureSiteFooterAssets() {
    if (siteFooterAssets) return;
    siteFooterAssets = true;
    try {
      if (!document.getElementById('ajie-sf-style')) {
        var st = document.createElement('style');
        st.id = 'ajie-sf-style';
        st.textContent = SITE_FOOTER_CSS;
        (document.head || document.documentElement).appendChild(st);
      }
      if (!document.querySelector('link[href*="font-awesome"]')) {
        var fa = document.createElement('link');
        fa.rel = 'stylesheet';
        fa.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css';
        (document.head || document.documentElement).appendChild(fa);
      }
      if (!document.querySelector('link[href*="fonts.googleapis.com"]')) {
        var gf = document.createElement('link');
        gf.rel = 'stylesheet';
        gf.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap';
        (document.head || document.documentElement).appendChild(gf);
      }
    } catch (eSf) {}
  }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function updateSiteFooterDynamic() {
    try {
      var sf = siteFooterRendered || mergeSiteFooter(cfg.siteFooter);
      var foots = document.querySelectorAll('.ajie-sf[data-ajie-sf="true"]');
      if (!foots.length) return;
      var launch = Date.parse(sf.launchDate + 'T00:00:00+08:00');
      if (!isFinite(launch)) launch = Date.parse(DEFAULT.siteFooter.launchDate + 'T00:00:00+08:00');
      var diff = Math.max(0, Date.now() - launch);
      var days = Math.floor(diff / 86400000);
      var hours = Math.floor((diff % 86400000) / 3600000);
      var mins = Math.floor((diff % 3600000) / 60000);
      var secs = Math.floor((diff % 60000) / 1000);
      var upHtml =
        '<div class="time-block"><span class="time-value">' + days + '</span><span class="time-label">天</span></div>' +
        '<div class="time-block"><span class="time-value">' + pad2(hours) + '</span><span class="time-label">时</span></div>' +
        '<div class="time-block"><span class="time-value">' + pad2(mins) + '</span><span class="time-label">分</span></div>' +
        '<div class="time-block"><span class="time-value">' + pad2(secs) + '</span><span class="time-label">秒</span></div>';
      // 北京时间（UTC+8）对应十二时辰
      var bj = new Date(Date.now() + 8 * 3600000);
      var bh = bj.getUTCHours();
      var shichen = (bh === 23 || bh === 0) ? '子时' :
        bh < 3 ? '丑时' : bh < 5 ? '寅时' : bh < 7 ? '卯时' : bh < 9 ? '辰时' :
        bh < 11 ? '巳时' : bh < 13 ? '午时' : bh < 15 ? '未时' : bh < 17 ? '申时' :
        bh < 19 ? '酉时' : bh < 21 ? '戌时' : '亥时';
      var loadMs = measurePageLoadMs();
      for (var i = 0; i < foots.length; i++) {
        var f = foots[i];
        var d = f.querySelector('#day_show_container');
        if (d) d.innerHTML = upHtml;
        var t = f.querySelector('#time_show');
        if (t) t.textContent = shichen;
        var l = f.querySelector('#load_show');
        if (l) l.textContent = loadMs == null ? '载入中...' : fmtPageLoadMs(loadMs);
      }
    } catch (eUpd) {}
  }
  function clearSiteFooterNode(node) {
    node.innerHTML = '';
    node.removeAttribute('data-ajie-sf');
    node.removeAttribute('data-ajie-sf-sig');
    node.classList.remove('ajie-sf');
  }
  function applySiteFooter(sfOverride) {
    if (!IS_SUN_PANEL) return;
    var on = (sfOverride || siteFooterPreview) ? true : cfg.showSiteFooter !== false;
    var sf = mergeSiteFooter(sfOverride || siteFooterPreview || cfg.siteFooter);
    siteFooterRendered = sf;
    var sig = JSON.stringify(sf);
    siteFooterBusy = true;
    try {
      var allSf = document.querySelectorAll('.ajie-sf[data-ajie-sf="true"]');
      var host = document.getElementById('ajie-sf-host');
      if (!on) {
        if (siteFooterTimer) { clearInterval(siteFooterTimer); siteFooterTimer = null; }
        for (var j = 0; j < allSf.length; j++) clearSiteFooterNode(allSf[j]);
        if (host && host.parentNode) host.parentNode.removeChild(host);
        siteFooterSig = '';
        return;
      }
      ensureSiteFooterAssets();
      var targets = [];
      if (sf.placement === 'footer') {
        var foots = document.querySelectorAll('.custom-footer');
        for (var i = 0; i < foots.length; i++) {
          // 兼容旧独立页脚脚本已注入的内容，避免重复叠加
          if (foots[i].getAttribute('data-footer-injected') === 'true' && foots[i].querySelector('.footer-body')) continue;
          targets.push(foots[i]);
        }
        if (host && host.parentNode) host.parentNode.removeChild(host);
      } else {
        for (var k = 0; k < allSf.length; k++) {
          if (allSf[k].classList.contains('custom-footer')) clearSiteFooterNode(allSf[k]);
        }
        if (!host) {
          host = document.createElement('div');
          host.id = 'ajie-sf-host';
          host.setAttribute('data-ajie-sf', 'true');
        }
        host.className = 'ajie-sf-host ajie-sf ' + (sf.placement === 'fixed-bottom' ? 'ajie-sf-fixed' : 'ajie-sf-below');
        if (sf.placement === 'below-bar') {
          var dock = document.getElementById('ajie-notice-dock');
          var anchor = dock || document.getElementById('ajie-notice-bar');
          if (anchor && anchor.parentNode) {
            if (anchor.nextSibling) anchor.parentNode.insertBefore(host, anchor.nextSibling);
            else anchor.parentNode.appendChild(host);
          } else document.body.appendChild(host);
        } else {
          document.body.appendChild(host);
        }
        targets.push(host);
      }
      for (var t = 0; t < targets.length; t++) {
        var node = targets[t];
        applySiteFooterStyle(node, sf);
        if (node.getAttribute('data-ajie-sf-sig') !== sig || node.getAttribute('data-ajie-sf') !== 'true') {
          node.innerHTML = buildSiteFooterHtml(sf);
          node.classList.add('ajie-sf');
          node.setAttribute('data-ajie-sf', 'true');
          node.setAttribute('data-ajie-sf-sig', sig);
        }
      }
      if (sig !== siteFooterSig || !siteFooterTimer) {
        updateSiteFooterDynamic();
        if (!siteFooterTimer) siteFooterTimer = setInterval(updateSiteFooterDynamic, 1000);
        // v5.29.5：页面 load 完成时立刻补一次真实加载耗时，不用等下一次整秒刷新
        if (!siteFooterLoadHooked) {
          siteFooterLoadHooked = true;
          try {
            if (document.readyState !== 'complete') window.addEventListener('load', function () { try { updateSiteFooterDynamic(); } catch (eSfLd) {} });
          } catch (eSfLd2) {}
        }
      }
      siteFooterSig = sig;
    } catch (eSf2) {}
    setTimeout(function () { siteFooterBusy = false; }, 0);
  }
  function watchSiteFooter() {
    if (siteFooterMo || !window.MutationObserver) return;
    try {
      siteFooterMo = new MutationObserver(function () { if (!siteFooterBusy) applySiteFooter(); });
      siteFooterMo.observe(document.body, { childList: true, subtree: true });
    } catch (eSfMo) {}
  }

  // 说明书演示页：若同页存在公告栏主脚本保存的 ajie_notice_cfg_v5.siteFooter，
  // 自动跟随其自定义项重渲染，使设置面板里的页脚编辑实时生效；独立使用时无此键则完全保持默认。
  var EXT_CFG_KEY = 'ajie_notice_cfg_v5', extCfgSig = '';
  var BASE_SITE_FOOTER = JSON.parse(JSON.stringify(DEFAULT.siteFooter));
  function syncExtSiteFooter() {
    var ext = null, sig = '';
    try {
      var raw = localStorage.getItem(EXT_CFG_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.siteFooter && typeof o.siteFooter === 'object') ext = o.siteFooter;
      }
    } catch (eExt) {}
    if (ext) sig = JSON.stringify(ext);
    if (sig === extCfgSig) return;
    extCfgSig = sig;
    Object.keys(BASE_SITE_FOOTER).forEach(function (k) { DEFAULT.siteFooter[k] = BASE_SITE_FOOTER[k]; });
    if (ext) Object.keys(BASE_SITE_FOOTER).forEach(function (k) {
      if (Object.prototype.hasOwnProperty.call(ext, k)) DEFAULT.siteFooter[k] = ext[k];
    });
    applySiteFooter();
  }
  function bootSiteFooter() {
    if (!document.querySelectorAll('.custom-footer').length) {
      var cf = document.createElement('div');
      cf.className = 'custom-footer';
      document.body.appendChild(cf);
    }
    syncExtSiteFooter();
    applySiteFooter();
    watchSiteFooter();
    setInterval(syncExtSiteFooter, 600);
    try { window.addEventListener('storage', function (e) { if (e.key === EXT_CFG_KEY) syncExtSiteFooter(); }); } catch (eSt) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootSiteFooter);
  else bootSiteFooter();
})();
