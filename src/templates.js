/* ============================================================
   TEMPLATES
   ------------------------------------------------------------
   Every page-building HTML template.
   ============================================================ */
import { app_js_file, css_file, homepage_js_file, authConfig, player_config, uiConfig, root_keys } from './config.js';

/* ---------- THEME: the glass look and the extra UI features ----------
   Sits on top of the hosted gdi.min.css / app.min.js. Change colours here. */
// Runs in <head>, before first paint. Light unless the visitor chose otherwise.
const theme_init = `<script>
  try {
    if (!localStorage.getItem('gdi-theme')) localStorage.setItem('gdi-theme', 'light');
    document.documentElement.setAttribute('data-bs-theme', localStorage.getItem('gdi-theme'));
    document.documentElement.setAttribute('data-view', localStorage.getItem('gdi-view') || 'list');
  } catch (_) { document.documentElement.setAttribute('data-bs-theme', 'light'); }
  </script>`;

const theme_css = `
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&display=swap">
  <style>
  :root,[data-bs-theme="light"]{
    --gdi-font:'Figtree',system-ui,-apple-system,'Segoe UI',Roboto,'Noto Sans',sans-serif;
    --gdi-bg:#e9f1f8;--gdi-surface:#fff;--gdi-surface-2:rgba(255,255,255,.55);
    --gdi-border:rgba(40,80,130,.2);--gdi-border-faint:rgba(40,80,130,.11);
    --gdi-text:#10213a;--gdi-text-muted:#40526d;--gdi-text-xmuted:#586a84;
    --gdi-accent:#0a5fcc;--gdi-accent-hover:#084a9f;--gdi-accent-soft:rgba(10,95,204,.11);
    --gdi-folder:#b96a00;--gdi-row-hover:rgba(255,255,255,.75);
    --gdi-nav-bg:rgba(255,255,255,.66);--gdi-nav-text:#10213a;--gdi-nav-border:rgba(40,80,130,.16);--gdi-nav-hover:rgba(10,95,204,.1);
    --gdi-radius:18px;--gdi-radius-sm:11px;
    --zx-glass:rgba(255,255,255,.62);--zx-edge:rgba(255,255,255,.95);
    --zx-shadow:0 14px 38px -14px rgba(28,62,110,.3);
    --zx-ok:#0b6b49;--zx-ok-soft:rgba(16,150,102,.14);--zx-lock:#8f4a00;--zx-lock-soft:rgba(217,130,20,.17);
    --zx-glow:radial-gradient(60vw 50vw at 6% -8%,#b9dcff 0,transparent 62%),radial-gradient(52vw 46vw at 102% 8%,#bdf0e2 0,transparent 60%),radial-gradient(56vw 44vw at 62% 108%,#ffdcc4 0,transparent 60%);
  }
  [data-bs-theme="dark"]{
    --gdi-bg:#0b1524;--gdi-surface:#15233a;--gdi-surface-2:rgba(255,255,255,.05);
    --gdi-border:rgba(170,205,255,.2);--gdi-border-faint:rgba(170,205,255,.1);
    --gdi-text:#eef4fd;--gdi-text-muted:#b3c3da;--gdi-text-xmuted:#94a7c2;
    --gdi-accent:#7db8ff;--gdi-accent-hover:#a8d0ff;--gdi-accent-soft:rgba(125,184,255,.16);
    --gdi-folder:#ffc261;--gdi-row-hover:rgba(255,255,255,.07);
    --gdi-nav-bg:rgba(14,27,46,.72);--gdi-nav-text:#eef4fd;--gdi-nav-border:rgba(170,205,255,.15);--gdi-nav-hover:rgba(125,184,255,.16);
    --zx-glass:rgba(30,49,80,.55);--zx-edge:rgba(255,255,255,.13);
    --zx-shadow:0 16px 40px -14px rgba(0,0,0,.65);
    --zx-ok:#7fe3ba;--zx-ok-soft:rgba(70,210,150,.16);--zx-lock:#ffc882;--zx-lock-soft:rgba(255,180,80,.16);
    --zx-glow:radial-gradient(60vw 50vw at 6% -8%,#17406f 0,transparent 62%),radial-gradient(52vw 46vw at 102% 8%,#124a48 0,transparent 60%),radial-gradient(56vw 44vw at 62% 108%,#4a3029 0,transparent 60%);
  }
  body{font-size:15px;background:var(--gdi-bg);-webkit-font-smoothing:antialiased}
  body::before{content:'';position:fixed;inset:0;z-index:-1;background:var(--zx-glow);pointer-events:none}
  :focus-visible{outline:2px solid var(--gdi-accent)!important;outline-offset:2px}

  .gdi-panel,.gdi-viewer-card,.gdi-login-card,.gdi-drive-card,.gdi-select-bar,.zx-message{
    background:var(--zx-glass);border:1px solid var(--zx-edge);box-shadow:var(--zx-shadow);
    -webkit-backdrop-filter:blur(20px) saturate(1.5);backdrop-filter:blur(20px) saturate(1.5)}

  .gdi-nav{height:62px;-webkit-backdrop-filter:blur(22px) saturate(1.6);backdrop-filter:blur(22px) saturate(1.6)}
  #content{padding-top:62px!important}
  .gdi-logo{font-size:18px;font-weight:800}
  .gdi-logo i{color:var(--gdi-accent);font-size:22px}
  .gdi-nav-btn{min-height:40px;min-width:40px;justify-content:center;font-size:14px;font-weight:600;border-radius:12px}
  #theme-toggle{font-size:17px}
  .gdi-search-form,[data-bs-theme="dark"] .gdi-search-form{background:var(--gdi-surface);border:1px solid var(--gdi-border);border-radius:13px}
  .gdi-search-input{font-size:15px;padding:9px 14px}
  .gdi-search-input::placeholder,[data-bs-theme="dark"] .gdi-search-input::placeholder,.gdi-filter-input::placeholder{color:var(--gdi-text-xmuted)}
  .gdi-search-btn,[data-bs-theme="dark"] .gdi-search-btn{color:var(--gdi-text-muted);font-size:15px}
  .gdi-nav .dropdown-menu,.dropdown-menu{background:var(--gdi-surface);border:1px solid var(--gdi-border);border-radius:14px;padding:6px;box-shadow:var(--zx-shadow)}
  .gdi-nav .dropdown-item,.dropdown-item{font-size:14.5px;padding:10px 12px;border-radius:9px}

  .gdi-wrap,.gdi-nav-inner{max-width:none;padding:0 clamp(16px,2vw,36px)}
  .gdi-viewer{max-width:none;margin-left:0;margin-right:0;padding:0}
  .gdi-breadcrumb-wrap{padding:22px 0 6px}
  .gdi-bc{font-size:15px}
  .gdi-bc a{font-weight:600;padding:4px 7px;border-radius:8px}
  .gdi-bc-cur{font-weight:700;padding:4px 7px}
  .gdi-bc-sep{font-size:13px}
  .gdi-select-bar{border-radius:14px;margin-top:16px;padding:8px 14px;font-size:14.5px;font-weight:600}
  .gdi-alert{font-size:14.5px;border-radius:12px}
  .gdi-toolbar{flex-wrap:wrap;gap:10px;padding:12px 14px;background:transparent}
  .gdi-filter-input{font-size:14.5px;padding:8px 12px 8px 32px;border-radius:11px;max-width:240px}
  .gdi-list-header{font-size:13px;text-transform:none;letter-spacing:0;color:var(--gdi-text-muted);padding:9px 16px;background:transparent}
  .gdi-sort-header::after{opacity:.6}
  .gdi-col-name{padding-left:44px}
  .gdi-size-gap,.gdi-col-size,.gdi-row-size{width:100px}
  .gdi-col-acts,.gdi-row-acts{width:86px}
  .gdi-row{min-height:56px;padding:8px 16px;background:transparent}
  .gdi-row-icon{width:38px;height:38px;border-radius:11px;justify-content:center;margin-right:8px;font-size:18px;background:var(--gdi-surface-2);overflow:hidden}
  .gdi-row-icon:has(.gdi-icon-folder){background:var(--zx-lock-soft)}
  .gdi-row-name{font-size:15.5px;font-weight:600}
  .gdi-row-size,.gdi-row-date{font-size:14px}
  .gdi-row-acts{opacity:1}
  .gdi-act-btn{min-width:38px;min-height:38px;justify-content:center;font-size:17px;border-radius:10px}
  .gdi-row-check,#select-all-checkboxes{width:18px;height:18px;margin-right:12px;accent-color:var(--gdi-accent)}
  #select-all-checkboxes{margin:0 4px 0 0}
  .gdi-count-bar{font-size:14px;padding:11px 16px;background:transparent}
  .gdi-empty{padding:64px 24px}.gdi-empty p{font-size:16px}
  .gdi-btn{font-size:14.5px;font-weight:600;padding:10px 16px;min-height:40px}
  .gdi-btn-primary{color:#fff}
  [data-bs-theme="dark"] .gdi-btn-primary,[data-bs-theme="dark"] .gdi-btn-primary:hover{color:#0b1524}
  .gdi-btn-ghost{color:var(--gdi-text);background:var(--gdi-surface-2)}
  .gdi-file-header,.gdi-viewer-footer{background:transparent}
  .gdi-file-header-name{font-size:18px;font-weight:700}
  .gdi-file-header-meta{font-size:14px}
  .gdi-dl-url-text{font-size:13px}
  .gdi-search-header{font-size:22px;font-weight:700;padding:24px 0 8px}
  .gdi-markdown{font-size:15.5px}
  .modal-content{border-radius:var(--gdi-radius);overflow:hidden}
  .modal-title{font-size:17px}
  .gdi-footer{font-size:14px}
  .zx-credit{text-align:center;font-weight:600}
  .zx-credit a{color:#71c55d!important;font-weight:600}
  .zx-credit a span{color:var(--gdi-text)}

  /* toolbar extras */
  .zx-chips{display:flex;gap:6px;flex-wrap:wrap;flex:1}
  .zx-chip,.zx-view button{border:1px solid var(--gdi-border);background:var(--gdi-surface-2);color:var(--gdi-text);font:600 14px var(--gdi-font);cursor:pointer;min-height:38px}
  .zx-chip{padding:0 13px;border-radius:19px}
  .zx-chip span{color:var(--gdi-text-muted);margin-left:5px;font-weight:500}
  .zx-chip[aria-pressed="true"],.zx-view button[aria-pressed="true"]{background:var(--gdi-accent);border-color:var(--gdi-accent);color:#fff}
  [data-bs-theme="dark"] .zx-chip[aria-pressed="true"],[data-bs-theme="dark"] .zx-view button[aria-pressed="true"]{color:#0b1524}
  .zx-chip[aria-pressed="true"] span{color:inherit}
  .zx-view{display:flex;margin-left:auto}
  .zx-view button{width:42px;font-size:17px}
  .zx-view button:first-child{border-radius:11px 0 0 11px}
  .zx-view button:last-child{border-radius:0 11px 11px 0;border-left:0}
  .zx-hide{display:none!important}
  .zx-thumb{display:none}

  /* grid view */
  [data-view="grid"] .gdi-panel>.gdi-list-header{display:none}
  [data-view="grid"] .gdi-panel>#list:not(:has(>.gdi-spinner-wrap:only-child)):not(:has(>.gdi-empty)){display:grid;grid-template-columns:repeat(auto-fill,minmax(176px,1fr));gap:14px;padding:16px}
  [data-view="grid"] .gdi-panel>#list>.gdi-row{position:relative;display:flex;flex-direction:column;align-items:stretch;padding:10px;gap:4px;border:1px solid var(--zx-edge);border-radius:15px;background:var(--gdi-surface-2)}
  [data-view="grid"] .gdi-panel>#list>.gdi-row:hover{background:var(--gdi-row-hover);border-color:var(--gdi-accent)}
  [data-view="grid"] #list>.gdi-row .gdi-row-icon{position:relative;width:100%;height:124px;margin:0 0 4px;font-size:46px}
  [data-view="grid"] #list>.gdi-row .zx-thumb{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0}
  [data-view="grid"] #list>.gdi-row .zx-thumb.ready{opacity:1}
  [data-view="grid"] #list>.gdi-row .gdi-row-name{flex:0 0 auto;padding:0 2px;white-space:normal;word-break:break-word;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
  [data-view="grid"] #list>.gdi-row .gdi-row-name::after{display:none!important}
  [data-view="grid"] #list>.gdi-row .gdi-row-size{display:block;width:auto;text-align:left;padding:0 2px}
  [data-view="grid"] #list>.gdi-row .gdi-row-date{display:none}
  [data-view="grid"] #list>.gdi-row .gdi-row-acts{width:100%;justify-content:flex-start;margin-top:auto}
  [data-view="grid"] #list>.gdi-row .gdi-row-acts:empty{display:none}
  [data-view="grid"] #list>.gdi-row .gdi-row-check{position:absolute;top:18px;left:18px;z-index:1;margin:0}

  /* home */
  .zx-hero{padding:36px 0 14px;max-width:720px}
  .zx-hero p{font-size:18px;font-weight:600;margin:0 0 14px}
  .zx-find{display:flex;background:var(--gdi-surface);border:1px solid var(--gdi-border);border-radius:16px;padding:6px;box-shadow:var(--zx-shadow)}
  .zx-find:focus-within{border-color:var(--gdi-accent)}
  .zx-find select,.zx-find input{border:0;background:transparent;color:var(--gdi-text);font:500 16px var(--gdi-font);min-height:46px;padding:0 12px;min-width:0}
  .zx-find select{max-width:200px;font-weight:600;border-right:1px solid var(--gdi-border);border-radius:10px 0 0 10px;text-overflow:ellipsis}
  .zx-find option{background:var(--gdi-surface);color:var(--gdi-text)}
  .zx-find input{flex:1}
  .zx-find .gdi-btn{font-size:16px;border-radius:11px;padding:0 20px}
  .gdi-drives-grid{grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:18px;padding:22px 0 56px}
  .gdi-drive-card{align-items:flex-start;text-align:left;padding:22px;gap:14px;transition:transform .18s,border-color .18s}
  .gdi-drive-card-icon{font-size:26px;width:54px;height:54px;border-radius:16px;display:grid;place-items:center;background:var(--zx-lock-soft)}
  .gdi-drive-card-name{font-size:17.5px;font-weight:700;line-height:1.3;flex:1}
  .zx-badge{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;font-weight:600;padding:4px 11px;border-radius:20px;background:var(--zx-ok-soft);color:var(--zx-ok)}
  .zx-badge.locked{background:var(--zx-lock-soft);color:var(--zx-lock)}

  /* sign in and message pages */
  .gdi-auth-wrap{background:transparent}
  .gdi-login-card,.zx-message{border-radius:24px}
  .gdi-login-title{font-size:25px;font-weight:800}
  .gdi-login-subtitle{font-size:15.5px}
  .gdi-field-label{font-size:14.5px;font-weight:600}
  .gdi-field-input{font-size:16px;padding:12px 14px;border-radius:12px;background:var(--gdi-surface)}
  .gdi-login-card .gdi-btn-primary{font-size:16px;min-height:48px}
  .gdi-login-footer{font-size:13.5px}
  .zx-message{max-width:460px;padding:40px 36px;text-align:center}
  .zx-message>i{font-size:44px;color:var(--gdi-accent)}
  .zx-message h1{font-size:26px;font-weight:800;margin:12px 0 8px}
  .zx-message p{font-size:16px;color:var(--gdi-text-muted);word-break:break-word;margin:0 0 22px}

  @media (max-width:768px){.gdi-col-acts,.gdi-row-acts{width:86px}}
  @media (max-width:560px){
    .gdi-nav-inner{padding:0 10px;gap:6px}
    .gdi-nav .gdi-logo{font-size:0}
    .gdi-nav-search{max-width:none;min-width:0;flex:1 1 0}
    .gdi-search-btn{padding:0 10px}
    .gdi-nav-actions{gap:0}
    .gdi-nav .gdi-nav-sep{display:none}
    .gdi-nav-btn{padding:6px}
    .gdi-row{padding:8px 10px}
    .gdi-row-name[data-size]:not([data-size=''])::after{font-size:13px}
    .gdi-filter-input{max-width:none;order:1}
    .zx-view{order:2}.zx-chips{order:3;flex-basis:100%}
    [data-view="grid"] .gdi-panel>#list:not(:has(>.gdi-spinner-wrap:only-child)):not(:has(>.gdi-empty)){grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:10px}
    .zx-hero{padding-top:24px}
    .zx-find{flex-wrap:wrap}
    .zx-find select{max-width:none;width:100%;border-right:0;border-bottom:1px solid var(--gdi-border);border-radius:10px 10px 0 0}
    .gdi-drives-grid{grid-template-columns:1fr;gap:12px}
    .gdi-login-card{padding:32px 22px 26px}
  }
  @media (prefers-reduced-motion:reduce){*,*::before{transition:none!important;scroll-behavior:auto!important}.gdi-drive-card:hover{transform:none}}
  </style>`;

// List/grid switch, file type chips, image previews, drive badges and the "/"
// shortcut. Re-runs whenever the hosted frontend changes the page.
// Site footer: one line, used on every page. {Y} becomes the current year.
const footer_html = `<div class="zx-credit">&copy; {Y} ${authConfig.siteName.replace(/&/g, '&amp;').replace(/</g, '&lt;')} &middot; Maintenance by <a href="https://lifaet.github.io/" target="_blank">Z<span>I</span>M</a></div>`;

const ui_script = `<script>
  (function() {
    const root = document.documentElement;
    const PREVIEW_LIMIT = 10 * 1024 * 1024; // previews load the original image
    const TYPES = [['folder', 'Folders'], ['image', 'Images'], ['video', 'Videos'], ['audio', 'Audio'], ['doc', 'Documents'], ['archive', 'Archives'], ['other', 'Other']];
    const DOCS = ['pdf', 'doc', 'md'];
    let active = 'all';

    function typeOf(row) {
      const icon = row.querySelector('.gdi-row-icon i');
      const m = icon && / gdi-icon-([a-z]+)/.exec(' ' + icon.className);
      const t = m ? m[1] : 'other';
      if (DOCS.includes(t)) return 'doc';
      return TYPES.some(function(x) { return x[0] === t; }) ? t : 'other';
    }
    function button(label, html, pressed, onclick) {
      const b = document.createElement('button');
      b.type = 'button';
      b.title = label;
      b.setAttribute('aria-label', label);
      b.setAttribute('aria-pressed', pressed);
      b.innerHTML = html;
      b.addEventListener('click', onclick);
      return b;
    }
    function viewSwitch() {
      const box = document.createElement('div');
      box.className = 'zx-view';
      [['list', 'List view', 'bi-list-ul'], ['grid', 'Grid view', 'bi-grid-fill']].forEach(function(v) {
        box.appendChild(button(v[1], '<i class="bi ' + v[2] + '"></i>', root.getAttribute('data-view') === v[0], function() {
          root.setAttribute('data-view', v[0]);
          try { localStorage.setItem('gdi-view', v[0]); } catch (_) {}
          box.replaceWith(viewSwitch());
          previews();
        }));
      });
      return box;
    }
    function previews() {
      if (root.getAttribute('data-view') !== 'grid') return;
      document.querySelectorAll('#list > .gdi-row[data-bytes]').forEach(function(row) {
        const holder = row.querySelector('.gdi-row-icon');
        if (row.hasAttribute('data-preview') || !holder || !holder.querySelector('.gdi-icon-image')) return;
        row.setAttribute('data-preview', '');
        const link = row.querySelector('a[href*="/download.aspx"], a.gdi-dl, a[download]');
        const check = row.querySelector('.gdi-row-check');
        const src = link ? link.href : check && check.value;
        if (!src || Number(row.dataset.bytes) > PREVIEW_LIMIT) return;
        const img = document.createElement('img');
        img.className = 'zx-thumb';
        img.loading = 'lazy';
        img.alt = '';
        img.onload = function() { img.classList.add('ready'); };
        img.onerror = function() { img.remove(); };
        img.src = src + (src.indexOf('?') < 0 ? '?' : '&') + 'inline=true';
        holder.prepend(img);
      });
    }
    function chips(toolbar, rows) {
      const counts = {};
      rows.forEach(function(r) { const t = typeOf(r); counts[t] = (counts[t] || 0) + 1; });
      const present = TYPES.filter(function(t) { return counts[t[0]]; });
      if (active !== 'all' && !counts[active]) active = 'all';
      rows.forEach(function(r) { r.classList.toggle('zx-hide', active !== 'all' && typeOf(r) !== active); });
      const key = active + JSON.stringify(counts);
      let box = toolbar.querySelector('.zx-chips');
      if (!box) {
        box = document.createElement('div');
        box.className = 'zx-chips';
        toolbar.insertBefore(box, toolbar.querySelector('.zx-view'));
      }
      if (box.dataset.key === key) return;
      box.dataset.key = key;
      box.textContent = '';
      if (present.length < 2) return;
      [['all', 'All', rows.length]].concat(present.map(function(t) { return [t[0], t[1], counts[t[0]]]; })).forEach(function(t) {
        const b = button('Show ' + t[1].toLowerCase(), t[1] + '<span>' + t[2] + '</span>', active === t[0], function() {
          active = t[0];
          enhance();
        });
        b.className = 'zx-chip';
        box.appendChild(b);
      });
    }
    function badges() {
      document.querySelectorAll('.gdi-drive-card').forEach(function(card, i) {
        if (card.querySelector('.zx-badge')) return;
        const locked = window.drive_locked && window.drive_locked[i];
        const name = card.querySelector('.gdi-drive-card-name');
        name.textContent = name.textContent.replace('\\u{1F513}', '').trim();
        const badge = document.createElement('span');
        badge.className = 'zx-badge' + (locked ? ' locked' : '');
        badge.innerHTML = locked ? '<i class="bi bi-lock-fill"></i> Password needed' : '<i class="bi bi-unlock-fill"></i> Open to everyone';
        card.appendChild(badge);
      });
    }
    function enhance() {
      badges();
      const toolbar = document.querySelector('.gdi-toolbar');
      const list = document.getElementById('list');
      if (toolbar && list) {
        if (!toolbar.querySelector('.zx-view')) toolbar.appendChild(viewSwitch());
        chips(toolbar, list.querySelectorAll(':scope > .gdi-row'));
      }
      previews();
    }
    // "Select all" must not pick up files the type filter is hiding
    document.addEventListener('change', function(e) {
      if (e.target.id !== 'select-all-checkboxes') return;
      setTimeout(function() {
        document.querySelectorAll('.zx-hide .gdi-row-check').forEach(function(c) { c.checked = false; });
      });
    });
    document.addEventListener('keydown', function(e) {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
      const box = document.querySelector('.zx-find input, .gdi-search-input');
      if (box) { e.preventDefault(); box.focus(); }
    });
    function footer() {
      const f = document.querySelector('.gdi-footer');
      if (!f || f.querySelector('.zx-credit')) return;
      f.innerHTML = ${JSON.stringify(footer_html)}.replace('{Y}', new Date().getFullYear());
    }
    new MutationObserver(function() { enhance(); footer(); }).observe(document.documentElement, { childList: true, subtree: true });
    enhance();
    footer();
  })();
  </script>`;

export function htmlSafeJSON(obj) {
  return JSON.stringify(obj).replace(/<\//g, '<\\/');
}

// The hosted frontend builds /N:/ links. Rewrite them to /slug/ (each root's
// slug from config) as they are added to the page, and show drive names in
// breadcrumbs.
const clean_urls_script = `<script>
  (function() {
    const keys = window.drive_keys || [];
    function toKey(n) { return keys[n] || n; }
    function clean() {
      // The hosted nav links the logo to the current drive; it should go home
      document.querySelectorAll('.gdi-logo:not([href="/"])').forEach(function(a) { a.setAttribute('href', '/'); });
      document.querySelectorAll('a[href^="/"]').forEach(function(a) {
        const href = a.getAttribute('href');
        const next = href.replace(/^\\/(\\d+):?(?=\\/|$)/, function(_, n) { return '/' + toKey(n); });
        if (next !== href) a.setAttribute('href', next);
      });
      document.querySelectorAll('form[action$=":search"]').forEach(function(f) {
        f.setAttribute('action', f.getAttribute('action').replace(/^\\/(\\d+):search$/, function(_, n) { return '/' + toKey(n) + '/search'; }));
      });
      document.querySelectorAll('.gdi-bc a, .gdi-bc-cur').forEach(function(a) {
        const i = keys.indexOf(a.textContent);
        const name = i >= 0 && window.drive_names[i];
        if (name) { a.textContent = name.length > 20 ? name.slice(0, 16) + '\u2026' : name; a.title = name; }
      });
    }
    new MutationObserver(clean).observe(document.documentElement, { childList: true, subtree: true });
    if (typeof window.title === 'function') {
      const setTitle = window.title;
      window.title = function(path) {
        return setTitle(path.replace(/^\\/([^\\/]+)(?=\\/)/, function(_, k) { const i = keys.indexOf(k); return '/' + (i >= 0 ? i : k) + ':'; }));
      };
    }
    clean();
  })();
  </script>`;

// player_config.player = 'movi': app.js renders an empty player box for an
// unknown player, so wrap its file_video() and put movi-player in that box.
// movi-player plays MKV / HEVC / AC-3 / embedded subtitles that <video> can't.
const movi_script = `<script>
  (function() {
    if (typeof window.file_video !== 'function') return;
    const original = window.file_video;
    // Start downloading the player as soon as a ?a=view page opens, in
    // parallel with the file lookup, instead of after it
    let script = null;
    function fetchPlayer() {
      if (script || window.customElements.get('movi-player')) return;
      script = document.createElement('script');
      script.src = player_config.movi_src;
      document.head.appendChild(script);
    }
    function load(cb) {
      if (window.customElements.get('movi-player')) return cb();
      fetchPlayer();
      window.customElements.whenDefined('movi-player').then(cb);
    }
    if (new URLSearchParams(location.search).get('a') === 'view') fetchPlayer();
    window.file_video = function(name, encoded_name, size, poster, url) {
      original.apply(this, arguments);
      const wrap = document.querySelector('.gdi-player-wrap');
      if (!wrap || UI.disable_player) return;
      load(function() {
        const m = document.createElement('movi-player');
        // No 'thumb': seek previews decode extra frames, which stutters HEVC in software
        ['controls', 'playsinline', 'fastseek', 'doubletap', 'resume'].forEach(function(a) { m.setAttribute(a, ''); });
        m.setAttribute('buffersize', '64'); // MB read ahead, fewer stalls on slow links
        m.setAttribute('objectfit', 'contain');
        m.setAttribute('theme', 'dark');
        m.setAttribute('title', name);
        m.setAttribute('resumekey', url);
        if (poster) m.setAttribute('poster', poster);
        // No hardware decoder for this codec: switch to software decoding by itself
        m.addEventListener('errordisplay', function(e) {
          if (e.detail && e.detail.canTrySoftware && !m.hasAttribute('sw')) {
            m.setAttribute('sw', '');
            m.src = url;
          }
        });
        m.src = url;
        wrap.innerHTML = '';
        wrap.appendChild(m);
        // Hide chapters: one continuous seek bar
        if (m.shadowRoot) {
          const st = document.createElement('style');
          st.textContent = '.movi-progress-bar.movi-has-chapters{background:var(--movi-progress-bg)!important}' +
            '.movi-progress-paint{mask-image:none!important;-webkit-mask-image:none!important}' +
            '.movi-chapter-markers,.movi-chapter-segment,.movi-chapter-pill,.movi-seek-chapter-title{display:none!important}';
          m.shadowRoot.appendChild(st);
        }
      });
    };
  })();
  </script>
  <style>
  .gdi-viewer-body:has(>.gdi-player-wrap){padding:0}
  .gdi-player-wrap{max-width:none;border-radius:0}
  .gdi-player-wrap movi-player{display:block;width:100%;aspect-ratio:16/9;max-height:75vh;background:#000}
  </style>`;

export function html(current_drive_order = 0, model = {}) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0"/>
  <title>${authConfig.siteName}</title>
  <meta name="robots" content="noindex" />
  <link rel="icon" href="${uiConfig.favicon}">
  ${theme_init}
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" crossorigin="anonymous">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css">
  <link rel="stylesheet" href="${css_file}">
  ${theme_css}${uiConfig.display_time ? '' : '<style>.gdi-col-date,.gdi-row-date{display:none}</style>'}
  <script>
  window.drive_names = JSON.parse('${htmlSafeJSON(authConfig.roots.map(it => it.name))}');
  window.drive_keys = JSON.parse('${htmlSafeJSON(root_keys)}');
  window.MODEL = JSON.parse('${htmlSafeJSON(model)}');
  window.current_drive_order = ${current_drive_order};
  window.UI = JSON.parse('${htmlSafeJSON(uiConfig)}');
  window.player_config = JSON.parse('${htmlSafeJSON(player_config)}');
  </script>
  <script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
  <script src="${app_js_file}"></script>
  ${player_config.player === 'movi' ? movi_script : ''}
  ${clean_urls_script}
  ${ui_script}
  <script src="https://cdn.jsdelivr.net/npm/marked@13.0.3/marked.min.js"></script>
</head>
<body>
</body>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" crossorigin="anonymous"></script>
  <script>
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(function(){});
  }
  </script>
  </html>`;
}

export const homepage = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <title>${authConfig.siteName}</title>
  <meta name="robots" content="noindex">
  <link rel="icon" href="${uiConfig.favicon}">
  ${theme_init}
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" crossorigin="anonymous">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css">
  <link rel="stylesheet" href="${css_file}">
  ${theme_css}${uiConfig.display_time ? '' : '<style>.gdi-col-date,.gdi-row-date{display:none}</style>'}
  <script>
    window.drive_names = JSON.parse('${htmlSafeJSON(authConfig.roots.map(it => it.name))}');
  window.drive_keys = JSON.parse('${htmlSafeJSON(root_keys)}');
    window.drive_locked = ${JSON.stringify(authConfig.roots.map(it => !!it.auth))};
    window.UI = JSON.parse('${htmlSafeJSON(uiConfig)}');
  </script>
  <script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
</head>
<body>
  <nav class="gdi-nav">
    <div class="gdi-nav-inner">
      <a class="gdi-logo" href="/">
        ${uiConfig.logo_image ? `<img src="${uiConfig.logo_link_name}" alt="${uiConfig.company_name}" height="30">` : `<i class="bi bi-cloud-fill"></i> ${uiConfig.logo_link_name}`}
      </a>
      <div class="gdi-nav-actions">
        <button id="theme-toggle" class="gdi-nav-btn" onclick="toggleThemeHP()" title="Toggle theme">
          <i class="bi bi-moon-stars" id="theme-icon"></i>
        </button>
        ${uiConfig.show_logout_button ? `<a class="gdi-nav-btn" href="/logout"><i class="bi bi-box-arrow-right"></i> Logout</a>` : ''}
      </div>
    </div>
  </nav>

  <div id="content">
    <div class="gdi-wrap">
      <header class="zx-hero">
        <p>Pick a drive to browse, or search inside one.</p>
        <form class="zx-find" method="get" action="/0/search" onsubmit="this.action='/'+document.getElementById('find-drive').value+'/search'">
          <select id="find-drive" aria-label="Drive to search">
            ${authConfig.roots.map((it, i) => `<option value="${i}">${it.name.replace('\u{1F513}', '').trim().replace(/&/g, '&amp;').replace(/</g, '&lt;')}</option>`).join('')}
          </select>
          <input name="q" type="search" placeholder="File or folder name" aria-label="File or folder name" required>
          <button class="gdi-btn gdi-btn-primary" type="submit"><i class="bi bi-search"></i> Search</button>
        </form>
      </header>
      <div id="list" class="gdi-drives-grid"></div>
      <div id="count" style="display:none;"></div>
    </div>
  </div>

  <footer class="gdi-footer"${uiConfig.hide_footer ? ' style="display:none;"' : ''}>
    ${footer_html.replace('{Y}', new Date().getFullYear())}
  </footer>

  <script src="${homepage_js_file}"></script>
  ${clean_urls_script}
  ${ui_script}
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" crossorigin="anonymous"></script>
  <script>
    function toggleThemeHP() {
      const cur = document.documentElement.getAttribute('data-bs-theme') || 'dark';
      const next = cur === 'dark' ? 'light' : 'dark';
      localStorage.setItem('gdi-theme', next);
      document.documentElement.setAttribute('data-bs-theme', next);
      const icon = document.getElementById('theme-icon');
      if (icon) icon.className = next === 'dark' ? 'bi bi-moon-stars' : 'bi bi-sun';
    }
    // Apply icon on load
    (function(){ const t=localStorage.getItem('gdi-theme')||'light'; const i=document.getElementById('theme-icon'); if(i) i.className = t==='dark'?'bi bi-moon-stars':'bi bi-sun'; })();
  </script>
</body>
</html>`;

export const login_html = `<!DOCTYPE html>
<html><head>
  <meta charset="UTF-8">
  <title>Sign in \u2014 ${authConfig.siteName}</title>
  <meta name="robots" content="noindex, nofollow">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <link rel="icon" href="${uiConfig.favicon}">
  ${theme_init}
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" crossorigin="anonymous">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css">
  <link rel="stylesheet" href="${css_file}">
  ${theme_css}${uiConfig.display_time ? '' : '<style>.gdi-col-date,.gdi-row-date{display:none}</style>'}
</head>
<body>
  <div class="gdi-auth-wrap">
    <div class="gdi-login-card">
      <div class="gdi-login-header">
        ${uiConfig.logo_image ? `<img src="${uiConfig.logo_link_name}" alt="${uiConfig.company_name}" class="gdi-login-logo">` : ''}
        <h1 class="gdi-login-title">${authConfig.siteName}</h1>
        <p class="gdi-login-subtitle">Sign in to continue</p>
      </div>
      <div id="error-msg" class="gdi-alert gdi-alert-error" style="display:none;"></div>
      <form id="login-form" autocomplete="on">
        <div class="gdi-field">
          <label class="gdi-field-label" for="username">Username</label>
          <input id="username" name="username" type="text" class="gdi-field-input"
            placeholder="Enter username" autocomplete="username" autofocus required>
        </div>
        <div class="gdi-field">
          <label class="gdi-field-label" for="password">Password</label>
          <div class="gdi-field-row">
            <input id="password" name="password" type="password" class="gdi-field-input"
              placeholder="Enter password" autocomplete="current-password" required>
            <button type="button" class="gdi-field-eye" id="toggle-pw" tabindex="-1">
              <i class="bi bi-eye" id="eye-icon"></i>
            </button>
          </div>
        </div>
        <button id="btn-login" type="submit" class="gdi-btn gdi-btn-primary gdi-btn-full">
          <i class="bi bi-box-arrow-in-right"></i> Sign in
        </button>
      </form>
      ${authConfig.enable_social_login && authConfig.google_client_id_for_login ? `
      <div class="gdi-login-divider"><span>or</span></div>
      <a href="https://accounts.google.com/o/oauth2/v2/auth?client_id=${authConfig.google_client_id_for_login}&redirect_uri=${encodeURIComponent(authConfig.redirect_domain + '/google_callback')}&response_type=code&scope=email%20profile&access_type=offline"
         class="gdi-btn gdi-btn-google">
        <svg viewBox="0 0 24 24" width="18" height="18" style="flex-shrink:0">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        Sign in with Google
      </a>` : ''}
      <p class="gdi-login-footer">&copy; ${uiConfig.copyright_year} ${authConfig.siteName}</p>
    </div>
  </div>
  <script>
    const loginRoot = '__LOGIN_ROOT__';
    document.getElementById('login-form').addEventListener('submit', function(e) {
      e.preventDefault();
      const btn = document.getElementById('btn-login');
      btn.disabled = true;
      btn.innerHTML = '<i class="bi bi-hourglass-split"></i> Signing in...';
      const body = new URLSearchParams({
        username: document.getElementById('username').value.trim(),
        password: document.getElementById('password').value
      });
      if (loginRoot) body.set('root', loginRoot);
      fetch('/login', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
        .then(function(r) { return r.json(); })
        .then(function(data) {
          if (!data.ok) {
            const el = document.getElementById('error-msg');
            el.style.display = '';
            el.textContent = data.message || 'Invalid username or password.';
            btn.disabled = false;
            btn.innerHTML = '<i class="bi bi-box-arrow-in-right"></i> Sign in';
          } else {
            btn.innerHTML = '<i class="bi bi-check-circle"></i> Signed in!';
            setTimeout(function() { if (loginRoot) window.location.reload(); else window.location.href = data.redirect || '/'; }, 300);
          }
        })
        .catch(function() {
          const el = document.getElementById('error-msg');
          el.style.display = '';
          el.textContent = 'Network error. Please try again.';
          btn.disabled = false;
          btn.innerHTML = '<i class="bi bi-box-arrow-in-right"></i> Sign in';
        });
    });
    document.getElementById('toggle-pw').addEventListener('click', function() {
      const pw = document.getElementById('password');
      const icon = document.getElementById('eye-icon');
      if (pw.type === 'password') { pw.type = 'text'; icon.className = 'bi bi-eye-slash'; }
      else { pw.type = 'password'; icon.className = 'bi bi-eye'; }
    });
    const qp = new URLSearchParams(window.location.search);
    if (qp.get('error')) {
      const el = document.getElementById('error-msg');
      el.style.display = '';
      el.textContent = qp.get('error');
    }
  </script>
</body></html>`;


function messagePage(icon, title, body) {
  return `<!DOCTYPE html>
<html lang="en"><head>
  <meta charset="utf-8">
  <title>${title} \u2014 ${authConfig.siteName}</title>
  <meta name="robots" content="noindex">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" href="${uiConfig.favicon}">
  ${theme_init}
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css">
  <link rel="stylesheet" href="${css_file}">
  ${theme_css}
</head>
<body>
  <div class="gdi-auth-wrap"><main class="zx-message">
    <i class="bi ${icon}"></i>
    <h1>${title}</h1>
    ${body}
  </main></div>
</body></html>`;
}

export const not_found = messagePage('bi-search', 'Page not found', `<p>Nothing exists at this address. The file may have been moved or renamed.</p>
    <a class="gdi-btn gdi-btn-primary" href="/">See all drives</a>`);

export const asn_blocked = messagePage('bi-shield-lock', 'Access denied', '<p>This site is not available from your network or region.</p>');

export const directlink = messagePage('bi-link-45deg', 'Direct links are off', `<p>Continue to open this file from the site.</p>
    <a class="gdi-btn gdi-btn-primary" id="goto-link" href="/">Continue</a>
    <script>document.getElementById('goto-link').href = window.location.href;</script>`);

// `root` is the index of the protected root being opened, if any.
export function login(root = null, status = 200) {
  return new Response(login_html.replace('__LOGIN_ROOT__', root === null ? '' : String(root)), {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

