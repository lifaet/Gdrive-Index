// GENERATED from src/ - edit src/ and regenerate, not this file.
// Paste into a Cloudflare Worker that uses Service Worker syntax.
// Required secrets: CLIENT_ID, CLIENT_SECRET, REFRESH_TOKEN, CRYPTO_BASE_KEY, HMAC_BASE_KEY

// ===== src/config.js =====
// Software: GDI-JS
// Version: 2.5.9
// Author: Parveen Bhadoo
// Website: https://gdi.js.org

// add multiple serviceaccounts as {}, {}, {}, random account will be selected by each time app is opened.

const environment = 'production'; // This Variable Decides the environment of the app. 'production' or 'development' or 'local'

const serviceaccounts = [];
const randomserviceaccount = serviceaccounts[Math.floor(Math.random() * serviceaccounts.length)]; // DO NOT TOUCH THIS
const domains_for_dl = ['']; // add multiple cloudflare addresses to balance the load on download/stream servers, eg. ['https://testing.fetchgoogleapi.workers.dev', 'https://testing2.fetchgoogleapi2.workers.dev']
const domain_for_dl = domains_for_dl[Math.floor(Math.random() * domains_for_dl.length)]; // DO NOT TOUCH THIS
const blocked_region = ['']; // add regional codes seperated by comma, eg. ['IN', 'US', 'PK']
const blocked_asn = []; // add ASN numbers from http://www.bgplookingglass.com/list-of-autonomous-system-numbers, eg. [16509, 12345]
const CDN_VERSION = '2.5.9'; // auto-updated by npm run build
const authConfig = {
  "siteName": "CDN-ZIM", // Website name
  "client_id": CLIENT_ID, // set as a Cloudflare Secret — wrangler secret put CLIENT_ID
  "client_secret": CLIENT_SECRET, // set as a Cloudflare Secret — wrangler secret put CLIENT_SECRET
  "refresh_token": REFRESH_TOKEN, // set as a Cloudflare Secret — wrangler secret put REFRESH_TOKEN
  "service_account": false, // true if you're using Service Account instead of user account
  "service_account_json": randomserviceaccount, // don't touch this one
  "files_list_page_size": 100,
  "search_result_list_page_size": 100,
  "enable_cors_file_down": false,
  "enable_password_file_verify": true, // support for .password file not working right now
  "direct_link_protection": false, // protects direct links with Display UI
  "disable_anonymous_download": false, // disables direct links without session
  "file_link_expiry": 30, // expire file link in set number of days
  // "search_all_drives": true, // search all of your drives instead of current drive if set to true
  // ACCESS RULES: the home page and every root WITHOUT "auth" are public.
  // A root WITH "auth" asks for one of the usernames/passwords listed there.
  // "protect_file_link": false on such a root lets anyone open a direct file link
  // (/5/folder/photo.jpg) without a password; browsing and search stay locked.
  "enable_login": true, // must stay true for roots with "auth" to be unlockable
  "require_login_for_site": false, // true = also require a login for the home page and public roots
  "enable_signup": false, // set to true if you want to add signup system
  "enable_social_login": false, // set to true if you want to add social login system
  "google_client_id_for_login": "", // Google Client ID for Login
  "google_client_secret_for_login": "", // Google Client Secret for Login
  "redirect_domain": "http://localhost:8787", // Domain for login redirect eg. https://example.com
  "login_database": "Local", // "Local" | "KV" | "D1" | "Hyperdrive"
  "login_days": 30, // days to keep logged in
  "enable_ip_lock": false, // set to true if you want to lock user downloads to user IP
  "single_session": false, // set to true if you want to allow only one session per user
  "ip_changed_action": false, // set to true if you want to logout user if IP changed
  "cors_domain": "*", 
  "users_list": [
    {
      "username": "superadmin",
      "password": "sUp3r@dM1n",
    }
  ],
  "roots": [
    {
      "id": "1lw4nykvjTl5HIvLn3Mf_7Qm1yzCFY82g",
      "name": "MSC-CSE-IU-Materials 🔓",
      "slug": "msc",
      "protect_file_link": false,
    },{
      "id": "1iKxeBPAh_2gvs9MJd830RvRPbwCSrtLc",
      "name": "BSc-ENG-CSE-RMU-Materials 🔓",
      "slug": "bsc",
      "protect_file_link": false,
    }, {
      "id": "1fIX-Tuzd7GZhsC3jbTJB_00lCpHTkOQO",
      "name": "Personal Documents",
      "slug": "personal",
      "protect_file_link": true,
      "auth": { "Zim": "Z1m01834@", "superadmin": "sUp3r@dM1n" } /* Remove double slash before "auth" to activate id password protection */
    }, {
      "id": "0AOWC3BqPtKeTUk9PVA",
      "name": "Temp Directory",
      "slug": "temp",
      "protect_file_link": true,
      "auth": { "moviesbayx": "moviesbayx", "superadmin": "sUp3r@dM1n" } /* Remove double slash before "auth" to activate id password protection */
    }, {
      "id": "13rXLVBGyMUKqsNnjfbNhaQfYet39FF1P",
      "name": "Quick Share 🔓",
      "slug": "quickshare",
      "protect_file_link": false
      //"auth": { "moviesbayx": "moviesbayx" } /* Remove double slash before "auth" to activate id password protection */
    }, {
      "id": "17sHPHmFEz9ZhZh1kCgkuf5AQgeqRcXeF",
      "name": "DB",
      "slug": "db",
      "protect_file_link": false,
      "auth": { "Zim": "Z1m01834@@", "superadmin": "sUp3r@dM1n" } /* Remove double slash before "auth" to activate id password protection */
    }, {
      "id": "1nW5QXMZIz1zv4t_5c2hNnge3K_Op7AVz",
      "name": "AZAD",
      "slug": "azad",
      "protect_file_link": false,
      "auth": { "Zim": "Z1m01834@@", "superadmin": "sUp3r@dM1n" } /* Remove double slash before "auth" to activate id password protection */
    }, {
      "id": "19K7ebKvROrn8xbegNmz4JgBNcMuqTlYa",
      "name": "Mirror",
      "slug": "Mirror",
      "protect_file_link": false,
      // "auth": { "Zim": "Z1m01834@@", "superadmin": "sUp3r@dM1n" } /* Remove double slash before "auth" to activate id password protection */
    }
  ]
};
const crypto_base_key = CRYPTO_BASE_KEY; // set as a Cloudflare Secret — wrangler secret put CRYPTO_BASE_KEY
const hmac_base_key = HMAC_BASE_KEY; // set as a Cloudflare Secret — wrangler secret put HMAC_BASE_KEY

// Google Workspace mimeType → export format table
const GDOC_EXPORT_FORMATS = {
  'application/vnd.google-apps.document':     { name: 'Google Doc',    formats: [{ label: 'PDF',  mime: 'application/pdf', ext: 'pdf' }, { label: 'DOCX', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', ext: 'docx' }, { label: 'TXT', mime: 'text/plain', ext: 'txt' }] },
  'application/vnd.google-apps.spreadsheet':  { name: 'Google Sheet',  formats: [{ label: 'PDF',  mime: 'application/pdf', ext: 'pdf' }, { label: 'XLSX', mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',           ext: 'xlsx' }, { label: 'CSV', mime: 'text/csv', ext: 'csv' }] },
  'application/vnd.google-apps.presentation': { name: 'Google Slides', formats: [{ label: 'PDF',  mime: 'application/pdf', ext: 'pdf' }, { label: 'PPTX', mime: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',   ext: 'pptx' }] },
};
const uiConfig = {
  "theme": "darkly", // switch between themes, default set to slate, select from https://gitlab.com/GoogleDriveIndex/Google-Drive-Index
  "version": CDN_VERSION, // auto-updated by build script — get latest code using generator at https://bdi-generator.hashhackers.com
  "debug_mode": false, // set to true to show a debug panel in the footer with API requests, errors, and page info
  // If you're using Image then set to true, If you want text then set it to false
  "logo_image": false, // true if you're using image link in next option.
  "logo_height": "", // only if logo_image is true
  "logo_width": "100px", // only if logo_image is true
  "favicon": 'https://cdn.jsdelivr.net/npm/@googledrive/index@' + CDN_VERSION + '/images/favicon.ico',
  // if logo is true then link otherwise just text for name
  "logo_link_name": authConfig.siteName,
  "fixed_header": true, // If you want the footer to be flexible or fixed.
  "header_padding": "80", // Value 80 for fixed header, Value 20 for flexible header. Required to be changed accordingly in some themes.
  "nav_link_1": "Home", // change navigation link name
  "nav_link_3": "Current Path", // change navigation link name
  "nav_link_4": "Contact", // change navigation link name
  "fixed_footer": false, // If you want the footer to be flexible or fixed.
  "hide_footer": true, // hides the footer from site entirely.
  "header_style_class": "navbar-dark bg-primary", // navbar-dark bg-primary || navbar-dark bg-dark || navbar-light bg-light
  "footer_style_class": "bg-primary", // bg-primary || bg-dark || bg-light
  "css_a_tag_color": "white", // Color Name or Hex Code eg. #ffffff
  "css_p_tag_color": "white", // Color Name or Hex Code eg. #ffffff
  "folder_text_color": "white", // Color Name or Hex Code eg. #ffffff
  "loading_spinner_class": "text-light", // https://getbootstrap.com/docs/5.0/components/spinners/#colors
  "search_button_class": "btn btn-danger", // https://getbootstrap.com/docs/5.0/components/buttons/#examples
  "path_nav_alert_class": "alert alert-primary", // https://getbootstrap.com/docs/4.0/components/alerts/#examples
  "file_view_alert_class": "alert alert-danger", // https://getbootstrap.com/docs/4.0/components/alerts/#examples
  "file_count_alert_class": "alert alert-secondary", // https://getbootstrap.com/docs/4.0/components/alerts/#examples
  "contact_link": "https://telegram.dog/Telegram", // Link to Contact Button on Menu
  "copyright_year": new Date().getFullYear(), // auto-detected current year
  "company_name": "The Bay Index", // Name next to copyright
  "company_link": "https://telegram.dog/Telegram", // link of copyright name
  "credit": true, // Set this to true to give us credit
  "display_size": true, // Set this to false to hide display file size
  "display_time": false, // Set this to false to hide display modified time for folder and files
  "display_download": true, // Set this to false to hide download icon for folder and files on main index
  "disable_player": false, // Set this to true to hide audio and video players
  "disable_video_download": false, // Remove Download, Copy Button on Videos
  "allow_selecting_files": true, // Disable Selecting Files to Download in Bulk
  "second_domain_for_dl": false, // If you want to display other URL for Downloading to protect your main domain.
  "poster": 'https://cdn.jsdelivr.net/npm/@googledrive/index@' + CDN_VERSION + '/images/poster.jpg', // Video poster URL or see Readme to how to load from Drive
  "audioposter": 'https://cdn.jsdelivr.net/npm/@googledrive/index@' + CDN_VERSION + '/images/music.jpg', // Video poster URL or see Readme to how to load from Drive
  "disable_audio_download": false, // Set this to true to hide download button on audio player
  "render_head_md": true, // Render Head.md
  "render_readme_md": true, // Render Readme.md
  "unauthorized_owner_link": "https://telegram.dog/Telegram", // Unauthorized Error Page Link to Owner
  "unauthorized_owner_email": "abuse@telegram.org", // Unauthorized Error Page Owner Email
  "downloaddomain": domain_for_dl, // Ignore this and set domains at top of this page after service accounts.
  "show_logout_button": authConfig.enable_login ? true : false, // set to true if you want to add logout button
  "show_quota": false, // Set to true to display storage quota usage bar (requires Drive API about.get scope)
};

const player_config = {
  "player": "movi", // movi || videojs || plyr || dplayer || jwplayer
  "videojs_version": "8.12.0", // Change videojs version in future when needed.
  "plyr_io_version": "3.7.8",
  "jwplayer_version": "8.16.2",
  "movi_src": "https://cdn.jsdelivr.net/npm/movi-player@0.4.1/dist/element.global.js" // movi-player: plays MKV / HEVC / AC-3 in the browser
};

// DON'T TOUCH BELOW THIS UNLESS YOU KNOW WHAT YOU'RE DOING
const gds = [];
const drive_list = authConfig.roots.map(it => it.id);
const cdn_base = 'https://cdn.jsdelivr.net/npm/@googledrive/index@' + CDN_VERSION;
const dev_mode = environment !== 'production';
let app_js_file;
if (environment === 'local') {
  app_js_file = 'http://127.0.0.1:5500/src/app.js';
} else {
  app_js_file = cdn_base + '/src/app.min.js';
}
const css_file = environment === 'local' ? 'http://127.0.0.1:5500/assets/gdi.css' : cdn_base + '/assets/gdi.min.css';
const homepage_js_file = environment === 'local' ? 'http://127.0.0.1:5500/assets/homepage.js' : cdn_base + '/assets/homepage.min.js';

// Safely embed any object as JSON inside a <script> tag.
// JSON.stringify alone does not escape "</script>", which allows an attacker
// to break out of the script block by including it in a user-controlled value.

// ===== src/utils.js =====
/* ============================================================
   UTILS
   ------------------------------------------------------------
   Generic helpers and constant objects: search-string cleanup,
   Drive/JWT constants, session+link crypto (AES-CBC + HMAC),
   query string building, sleep/retry backoff, JWT decoding.
   Fully replaced by every upstream update — you never edit
   this file by hand.
   ============================================================ */



const SearchFunction = {
  formatSearchKeyword: function(keyword) {
    const nothing = "";
    const space = " ";
    if (!keyword) return nothing;
    return keyword.replace(/(!=)|['"=<>/\\:]/g, nothing)
      .replace(/[,，|(){}]/g, space)
      .trim();
  }

};

const DriveFixedTerms = new(class {
  default_file_fields = 'parents,id,name,mimeType,modifiedTime,createdTime,fileExtension,size';
  gd_root_type = {
    user_drive: 0,
    share_drive: 1
  };
  folder_mime_type = 'application/vnd.google-apps.folder';
})();

// Token Generation for Service Accounts
const JSONWebToken = {
  header: {
    alg: 'RS256',
    typ: 'JWT'
  },
  importKey: async function(pemKey) {
    const pemDER = this.textUtils.base64ToArrayBuffer(pemKey.split('\n').map(s => s.trim()).filter(l => l.length && !l.startsWith('---')).join(''));
    return crypto.subtle.importKey('pkcs8', pemDER, {
      name: 'RSASSA-PKCS1-v1_5',
      hash: 'SHA-256'
    }, false, ['sign']);
  },
  createSignature: async function(text, key) {
    const textBuffer = this.textUtils.stringToArrayBuffer(text);
    return crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, textBuffer);
  },
  generateGCPToken: async function(serviceAccount) {
    const iat = parseInt(Date.now() / 1000);
    const payload = {
      "iss": serviceAccount.client_email,
      "scope": "https://www.googleapis.com/auth/drive",
      "aud": "https://oauth2.googleapis.com/token",
      "exp": iat + 3600,
      "iat": iat
    };
    const toBase64Url = s => s.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
    const encPayload = toBase64Url(btoa(JSON.stringify(payload)));
    const encHeader  = toBase64Url(btoa(JSON.stringify(this.header)));
    const key = await this.importKey(serviceAccount.private_key);
    const signed = await this.createSignature(encHeader + "." + encPayload, key);
    return encHeader + "." + encPayload + "." + toBase64Url(this.textUtils.arrayBufferToBase64(signed));
  },
  textUtils: {
    base64ToArrayBuffer: function(base64) {
      const binary_string = atob(base64);
      const len = binary_string.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binary_string.charCodeAt(i);
      }
      return bytes.buffer;
    },
    stringToArrayBuffer: function(str) {
      const len = str.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = str.charCodeAt(i);
      }
      return bytes.buffer;
    },
    arrayBufferToBase64: function(buffer) {
      let binary = '';
      const bytes = new Uint8Array(buffer);
      const len = bytes.byteLength;
      for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      return btoa(binary);
    }
  }
};

// web crypto functions
// v2.4.0+: random IV prepended to ciphertext (16 bytes IV || ciphertext → base64)
async function encryptString(string) {
  const iv = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(crypto_base_key),
    "AES-CBC",
    false,
    ["encrypt"]
  );
  const encryptedData = await crypto.subtle.encrypt(
    { name: "AES-CBC", iv },
    key,
    new TextEncoder().encode(string)
  );
  const encryptedBytes = new Uint8Array(encryptedData);
  const combined = new Uint8Array(iv.length + encryptedBytes.length);
  combined.set(iv);
  combined.set(encryptedBytes, iv.length);
  return btoa(Array.from(combined, b => String.fromCharCode(b)).join(""));
}

async function decryptString(encryptedString) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(crypto_base_key),
    "AES-CBC",
    false,
    ["decrypt"]
  );
  const combined = Uint8Array.from(atob(encryptedString), c => c.charCodeAt(0));

  const iv = combined.slice(0, 16);
  const ciphertext = combined.slice(16);
  const decryptedData = await crypto.subtle.decrypt({ name: "AES-CBC", iv }, key, ciphertext);
  return new TextDecoder().decode(decryptedData);
}

// Web Crypto Integrity Generate API
async function genIntegrity(data, key = hmac_base_key) {
  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(data);
  const hmacKey = await crypto.subtle.importKey(
      'raw',
      encoder.encode(key), {
          name: 'HMAC',
          hash: 'SHA-256'
      },
      false,
      ['sign']
  );
  const hmacBuffer = await crypto.subtle.sign('HMAC', hmacKey, dataBuffer);

  // Convert the HMAC buffer to hexadecimal string
  const hmacArray = Array.from(new Uint8Array(hmacBuffer));
  const hmacHex = hmacArray.map(byte => byte.toString(16).padStart(2, '0')).join('');

  return hmacHex;
}

async function checkintegrity(expectedHex, actualHex) {
  // Constant-time comparison via HMAC verify to prevent timing attacks
  if (typeof expectedHex !== 'string' || typeof actualHex !== 'string') return false;
  if (expectedHex.length !== actualHex.length) return false;
  const enc = new TextEncoder();
  // Re-sign actualHex and compare against expectedHex using crypto.subtle
  // as a constant-time equal-length byte comparison
  const keyMaterial = await crypto.subtle.importKey(
    'raw', enc.encode(hmac_base_key),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const sig1 = await crypto.subtle.sign('HMAC', keyMaterial, enc.encode(expectedHex));
  const sig2 = await crypto.subtle.sign('HMAC', keyMaterial, enc.encode(actualHex));
  const a = new Uint8Array(sig1);
  const b = new Uint8Array(sig2);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}
// end handlerequest

function enQuery(data) {
  const ret = [];
  for (const d in data) {
    ret.push(encodeURIComponent(d) + '=' + encodeURIComponent(data[d]));
  }
  return ret.join('&');
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


function trimChar(str, char) {
  if (char) {
    return str.replace(new RegExp('^\\' + char + '+|\\' + char + '+$', 'g'), '');
  }
  return str.trim();
}


function decodeJwtToken(token) {
  const base64Url = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
    return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
  }).join(''));

  return JSON.parse(jsonPayload);
}
// ===== src/templates.js =====
/* ============================================================
   TEMPLATES
   ------------------------------------------------------------
   Every page-building HTML template. This file is yours —
   updates never overwrite it automatically, only warn if
   upstream's version has changed shape.
   ============================================================ */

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
    new MutationObserver(enhance).observe(document.documentElement, { childList: true, subtree: true });
    enhance();
  })();
  </script>`;

function htmlSafeJSON(obj) {
  return JSON.stringify(obj).replace(/<\//g, '<\\/');
}

// The hosted frontend builds /N:/ links. Rewrite them to the clean /N/ form as
// they are added to the page, and show drive names in breadcrumbs.
const clean_urls_script = `<script>
  (function() {
    function clean() {
      // The hosted nav links the logo to the current drive; it should go home
      document.querySelectorAll('.gdi-logo:not([href="/"])').forEach(function(a) { a.setAttribute('href', '/'); });
      document.querySelectorAll('a[href^="/"]').forEach(function(a) {
        const href = a.getAttribute('href');
        const next = href.replace(/^\\/(\\d+):(?=\\/)/, '/$1');
        if (next !== href) a.setAttribute('href', next);
      });
      document.querySelectorAll('form[action$=":search"]').forEach(function(f) {
        f.setAttribute('action', f.getAttribute('action').replace(/:search$/, '/search'));
      });
      document.querySelectorAll('.gdi-bc a').forEach(function(a) {
        const m = /^\\/(\\d+)\\/$/.exec(a.getAttribute('href'));
        const name = m && window.drive_names[m[1]];
        if (name && a.textContent === m[1]) { a.textContent = name; a.title = name; }
      });
    }
    new MutationObserver(clean).observe(document.documentElement, { childList: true, subtree: true });
    if (typeof window.title === 'function') {
      const setTitle = window.title;
      window.title = function(path) { return setTitle(path.replace(/^\\/(\\d+)(?=\\/)/, '/$1:')); };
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

function html(current_drive_order = 0, model = {}) {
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

const homepage = `<!DOCTYPE html>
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
    ${uiConfig.credit ? `<span>Redesigned by <a href="https://www.npmjs.com/package/@googledrive/index" target="_blank">TheFirstSpeedster</a></span> &middot; ` : ''}
    <span>&copy; ${uiConfig.copyright_year} <a href="${uiConfig.company_link}" target="_blank">${uiConfig.company_name}</a></span>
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

const login_html = `<!DOCTYPE html>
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

const not_found = messagePage('bi-search', 'Page not found', `<p>Nothing exists at this address. The file may have been moved or renamed.</p>
    <a class="gdi-btn gdi-btn-primary" href="/">See all drives</a>`);

const asn_blocked = messagePage('bi-shield-lock', 'Access denied', '<p>This site is not available from your network or region.</p>');

const directlink = messagePage('bi-link-45deg', 'Direct links are off', `<p>Continue to open this file from the site.</p>
    <a class="gdi-btn gdi-btn-primary" id="goto-link" href="/">Continue</a>
    <script>document.getElementById('goto-link').href = window.location.href;</script>`);

// `root` is the index of the protected root being opened, if any.
function login(root = null, status = 200) {
  return new Response(login_html.replace('__LOGIN_ROOT__', root === null ? '' : String(root)), {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}


// ===== src/drive.js =====
/* ============================================================
   DRIVE
   ------------------------------------------------------------
   Google Drive API client: OAuth token handling, the googleDrive
   class (list/search/path resolution), and file downloads.
   Fully replaced by every upstream update — you never edit this
   file by hand.
   ============================================================ */



async function getAccessToken() {
  if (authConfig.expires == undefined || authConfig.expires < Date.now()) {
    const obj = await fetchAccessToken();
    if (obj.access_token != undefined) {
      authConfig.accessToken = obj.access_token;
      authConfig.expires = Date.now() + 3500 * 1000;
    }
  }
  return authConfig.accessToken;
}

async function fetchAccessToken() {
  const url = "https://www.googleapis.com/oauth2/v4/token";
  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded'
  };
  let post_data;
  if (authConfig.service_account && typeof authConfig.service_account_json != "undefined") {
    const jwttoken = await JSONWebToken.generateGCPToken(authConfig.service_account_json);
    post_data = {
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwttoken,
    };
  } else {
    post_data = {
      client_id: authConfig.client_id,
      client_secret: authConfig.client_secret,
      refresh_token: authConfig.refresh_token,
      grant_type: "refresh_token",
    };
  }

  const requestOption = {
    'method': 'POST',
    'headers': headers,
    'body': enQuery(post_data)
  };

  let response;
  for (let i = 0; i < 3; i++) {
    response = await fetch(url, requestOption);
    if (response.ok) {
      break;
    }
    await sleep(800 * (i + 1));
  }
  if (!response.ok) {
    throw new Error(`fetchAccessToken failed with status ${response.status}`);
  }
  return await response.json();
}
async function generateLink(file_id, user_ip) {
  const encrypted_id = await encryptString(file_id);
  const expiry = Date.now() + 1000 * 60 * 60 * 24 * authConfig.file_link_expiry;
  const encrypted_expiry = await encryptString(expiry.toString());
  let url;
  if (authConfig['enable_ip_lock'] && user_ip) {
    const encrypted_ip = await encryptString(user_ip);
    const integrity = await genIntegrity(`${file_id}|${expiry}|${user_ip}`);
    url = `/download.aspx?file=${encodeURIComponent(encrypted_id)}&expiry=${encodeURIComponent(encrypted_expiry)}&ip=${encodeURIComponent(encrypted_ip)}&mac=${encodeURIComponent(integrity)}`;
  } else {
    const integrity = await genIntegrity(`${file_id}|${expiry}`);
    url = `/download.aspx?file=${encodeURIComponent(encrypted_id)}&expiry=${encodeURIComponent(encrypted_expiry)}&mac=${encodeURIComponent(integrity)}`;
  }
  return url;
}

/*async function findItemById(gd, id) {
  console.log(id)
  const is_user_drive = this.root_type === DriveFixedTerms.gd_root_type.user_drive;
  let url = `https://www.googleapis.com/drive/v3/files/${id}?fields=${DriveFixedTerms.default_file_fields}${is_user_drive ? '' : '&supportsAllDrives=true'}`;
  let requestOption = await gd.requestOptions();
  let res = await fetch(url, requestOption);
  return await res.json();
}*/

// Each unlocked root has its own cookie, so one user can have a different
// password per root. The password is re-checked on every request, which means
// changing it in the config locks out existing logins.
async function hasRootAccess(request, order) {
  const auth = authConfig.roots[order].auth;
  if (!auth) return false;
  const cookie = (request.headers.get('cookie') || '').match(new RegExp(`(?:^|;\\s*)access_${order}=([^;]*)`));
  if (!cookie) return false;
  try {
    const [user, pass, expiry] = await Promise.all(cookie[1].split('|').map(decryptString));
    return Number(expiry) > Date.now() && Object.hasOwn(auth, user) && auth[user] === pass;
  } catch (_) {
    return false;
  }
}

// start of class googleDrive
class googleDrive {
  constructor(authConfig, order) {
    this.order = order;
    this.root = authConfig.roots[order];
    // Only an explicit false opens direct links of a root with auth
    this.root.protect_file_link = this.root.protect_file_link !== false;
    this.url_path_prefix = `/${order}`;
    this.authConfig = authConfig;
    this.paths = [];
    this.files = [];
    this.passwords = [];
    this.paths["/"] = this.root['id'];
  }
  // null when the visitor may open this root, otherwise the response to send.
  async accessDenied(request) {
    if (!this.root.auth || await hasRootAccess(request, this.order)) return null;
    if (request.method === 'POST') {
      return new Response(JSON.stringify({ error: { message: 'Login required for this drive.' } }), {
        status: 401,
        headers: { 'Content-Type': 'application/json;charset=UTF-8', 'Cache-Control': 'no-store' }
      });
    }
    return login(this.order, 401);
  }
  async init() {
    await getAccessToken();
    if (authConfig.user_drive_real_root_id) return;
    const root_obj = await (gds[0] || this).findItemById('root');
    if (root_obj && root_obj.id) {
      authConfig.user_drive_real_root_id = root_obj.id;
    }
  }

  async initRootType() {
    const root_id = this.root['id'];
    const types = DriveFixedTerms.gd_root_type;
    const explicit_type = this.root.type;
    if (explicit_type === 'shared_drive') {
      this.root_type = types.share_drive;
      return;
    }
    if (explicit_type === 'root' || explicit_type === 'folder') {
      this.root_type = types.user_drive;
      return;
    }
    // fallback: auto-detect (legacy configs without explicit type)
    if (root_id === 'root' || root_id === authConfig.user_drive_real_root_id) {
      this.root_type = types.user_drive;
    } else {
      this.root_type = types.share_drive;
    }
  }


  async get_single_file(path) {
    if (typeof this.files[path] == 'undefined') {
      this.files[path] = await this.get_single_file_api(path);
    }
    return this.files[path];
  }

  async get_single_file_api(path) {
    const arr = path.split('/');
    let name = arr.pop();
    name = decodeURIComponent(name).replace(/\'/g, "\\'");
    const dir = arr.join('/') + '/';
    console.log("try " + name, dir);
    const parent = await this.findPathId(dir);
    console.log("try " + parent);
    let url = 'https://www.googleapis.com/drive/v3/files';
    const params = {
      'includeItemsFromAllDrives': true,
      'supportsAllDrives': true
    };
    params.q = `'${parent}' in parents and name = '${name}' and trashed = false and mimeType != 'application/vnd.google-apps.shortcut'`;
    params.fields = "files(id, name, mimeType, size ,createdTime, modifiedTime, iconLink, thumbnailLink, driveId, fileExtension)";
    url += '?' + enQuery(params);
    const requestOption = await this.requestOptions();
    let response;
    for (let i = 0; i < 3; i++) {
      response = await fetch(url, requestOption);
      if (response.ok) {
        break;
      }
      await sleep(800 * (i + 1));
    }
    if (!response.ok) return undefined;
    const obj = await response.json();
    // console.log(obj);
    return obj.files && obj.files[0];
  }

  async request_list_of_files(path, page_token = null, page_index = 0) {
    if (this.path_children_cache == undefined) {
      // { <path> :[ {nextPageToken:'',data:{}}, {nextPageToken:'',data:{}} ...], ...}
      this.path_children_cache = {};
    }

    if (this.path_children_cache[path] &&
      this.path_children_cache[path][page_index] &&
      this.path_children_cache[path][page_index].data
    ) {
      const child_obj = this.path_children_cache[path][page_index];
      return {
        nextPageToken: child_obj.nextPageToken || null,
        curPageIndex: page_index,
        data: child_obj.data
      };
    }

    const id = await this.findPathId(path);
    const result = await this._list_gdrive_files(id, page_token, page_index);
    const data = result.data;
    if (result.nextPageToken && data.files) {
      if (!Array.isArray(this.path_children_cache[path])) {
        this.path_children_cache[path] = [];
      }
      this.path_children_cache[path][Number(result.curPageIndex)] = {
        nextPageToken: result.nextPageToken,
        data: data
      };
    }

    return result;
  }

  // listing files usign google drive api
  async _list_gdrive_files(parent, page_token = null, page_index = 0) {

    if (parent == undefined || parent == null) {
      return { nextPageToken: null, curPageIndex: page_index, data: { files: [] } };
    }
    let obj;
    const params = {
      'includeItemsFromAllDrives': true,
      'supportsAllDrives': true
    };
    params.q = `'${parent}' in parents and trashed = false AND name !='.password' and mimeType != 'application/vnd.google-apps.shortcut' and mimeType != 'application/vnd.google-apps.form' and mimeType != 'application/vnd.google-apps.site'`;
    params.orderBy = 'folder, name, modifiedTime desc';
    params.fields = "nextPageToken, files(id, name, mimeType, size, modifiedTime, driveId, kind, fileExtension)";
    params.pageSize = this.authConfig.files_list_page_size;

    if (page_token) {
      params.pageToken = page_token;
    }
    let url = 'https://www.googleapis.com/drive/v3/files';
    url += '?' + enQuery(params);
    const requestOption = await this.requestOptions();
    let response;
    for (let i = 0; i < 3; i++) {
      response = await fetch(url, requestOption);
      if (response.ok) {
        break;
      }
      await sleep(800 * (i + 1));
    }
    obj = await response.json();
    if (!obj.files) obj.files = [];

    return {
      nextPageToken: obj.nextPageToken || null,
      curPageIndex: page_index,
      data: obj
    };
  }

  async password(path) {
    if (this.passwords[path] !== undefined) {
      return this.passwords[path];
    }

    const file = await this.get_single_file(path + '.password');
    if (file == undefined) {
      this.passwords[path] = null;
    } else {
      const url = `https://www.googleapis.com/drive/v3/files/${file.id}?alt=media`;
      const requestOption = await this.requestOptions();
      const response = await this.fetch200(url, requestOption);
      this.passwords[path] = await response.text();
    }

    return this.passwords[path];
  }

  async searchFilesinDrive(origin_keyword, page_token = null, page_index = 0) {
    const types = DriveFixedTerms.gd_root_type;
    const is_user_drive = this.root_type === types.user_drive;
    const is_share_drive = this.root_type === types.share_drive;
    const empty_result = {
      nextPageToken: null,
      curPageIndex: page_index,
      data: null
    };

    if (!is_user_drive && !is_share_drive) {
      return empty_result;
    }
    const keyword = SearchFunction.formatSearchKeyword(origin_keyword);
    if (!keyword) {
      return empty_result;
    }
    const words = keyword.split(/\s+/);
    const name_search_str = `name contains '${words.join("' AND name contains '")}'`;
    const params = {};
    if (is_user_drive) {
      if (authConfig.search_all_drives) {
        params.corpora = 'allDrives';
        params.includeItemsFromAllDrives = true;
        params.supportsAllDrives = true;
      } else {
        params.corpora = 'user';
      }
    }
    if (is_share_drive) {
      if (authConfig.search_all_drives) {
        params.corpora = 'allDrives';
      } else {
        params.corpora = 'drive';
        params.driveId = this.root.id;
      }
      params.includeItemsFromAllDrives = true;
      params.supportsAllDrives = true;
    }
    if (page_token) {
      params.pageToken = page_token;
    }
    params.q = `trashed = false AND mimeType != 'application/vnd.google-apps.shortcut' and mimeType != 'application/vnd.google-apps.form' and mimeType != 'application/vnd.google-apps.site' AND name !='.password' AND (${name_search_str})`;
    params.fields = "nextPageToken, files(id, driveId, name, mimeType, size , modifiedTime)";
    params.pageSize = this.authConfig.search_result_list_page_size;
    params.orderBy = 'folder, name, modifiedTime desc';

    let url = 'https://www.googleapis.com/drive/v3/files';
    url += '?' + enQuery(params);
    const requestOption = await this.requestOptions();
    let response;
    for (let i = 0; i < 3; i++) {
      response = await fetch(url, requestOption);
      if (response.ok) {
        break;
      }
      await sleep(800 * (i + 1));
    }
    if (!response.ok) {
      return { nextPageToken: null, curPageIndex: page_index, data: { files: [] } };
    }
    const res_obj = await response.json();

    return {
      nextPageToken: res_obj.nextPageToken || null,
      curPageIndex: page_index,
      data: res_obj
    };
  }

  async findItemById(id) {
    const url = `https://www.googleapis.com/drive/v3/files/${id}?fields=${DriveFixedTerms.default_file_fields}&supportsAllDrives=true`;
    const requestOption = await this.requestOptions();
    const res = await fetch(url, requestOption);
    if (!res.ok) return null;
    return await res.json();
  }

  async findPathId(path) {
    let c_path = '/';
    let c_id = this.paths[c_path];

    const arr = path.replace(/^\/+|\/+$/g, '').split('/');
    for (const name of arr) {
      c_path += name + '/';

      if (typeof this.paths[c_path] == 'undefined') {
        const id = await this._findDirId(c_id, name);
        this.paths[c_path] = id;
      }

      c_id = this.paths[c_path];
      if (c_id == undefined || c_id == null) {
        break;
      }
    }
    console.log('findPathId: ', path, c_id);
    return this.paths[path];
  }

  async _findDirId(parent, name) {
    name = decodeURIComponent(name).replace(/\'/g, "\\'");
    if (parent == undefined) {
      return null;
    }

    let url = 'https://www.googleapis.com/drive/v3/files';
    const params = {
      'includeItemsFromAllDrives': true,
      'supportsAllDrives': true
    };
    params.q = `'${parent}' in parents and mimeType = 'application/vnd.google-apps.folder' and name = '${name}'  and trashed = false`;
    params.fields = "nextPageToken, files(id, name, mimeType)";
    url += '?' + enQuery(params);
    const requestOption = await this.requestOptions();
    let response;
    for (let i = 0; i < 3; i++) {
      response = await fetch(url, requestOption);
      if (response.ok) {
        break;
      }
      await sleep(800 * (i + 1));
    }
    if (!response.ok) return null;
    const obj = await response.json();
    if (!obj.files || obj.files[0] == undefined) {
      return null;
    }
    return obj.files[0].id;
  }

  /*async getAccessToken() {
    console.log("accessToken");
    if (this.authConfig.expires == undefined || this.authConfig.expires < Date.now()) {
      const obj = await fetchAccessToken();
      if (obj.access_token != undefined) {
        this.authConfig.accessToken = obj.access_token;
        this.authConfig.expires = Date.now() + 3500 * 1000;
      }
    }
    return this.authConfig.accessToken;
  }*/

  /*async fetchAccessToken() {
    console.log("fetchAccessToken");
    const url = "https://www.googleapis.com/oauth2/v4/token";
    const headers = {
      'Content-Type': 'application/x-www-form-urlencoded'
    };
    var post_data;
    if (this.authConfig.service_account && typeof this.authConfig.service_account_json != "undefined") {
      const jwttoken = await JSONWebToken.generateGCPToken(this.authConfig.service_account_json);
      post_data = {
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: jwttoken,
      };
    } else {
      post_data = {
        client_id: this.authConfig.client_id,
        client_secret: this.authConfig.client_secret,
        refresh_token: this.authConfig.refresh_token,
        grant_type: "refresh_token",
      };
    }

    let requestOption = {
      'method': 'POST',
      'headers': headers,
      'body': enQuery(post_data)
    };

    let response;
    for (let i = 0; i < 3; i++) {
      response = await fetch(url, requestOption);
      if (response.ok) {
        break;
      }
      await sleep(800 * (i + 1));
    }
    return await response.json();
  }*/

  async fetch200(url, requestOption) {
    let response;
    for (let i = 0; i < 3; i++) {
      response = await fetch(url, requestOption);
      if (response.ok) {
        break;
      }
      await sleep(800 * (i + 1));
    }
    return response;
  }

  async requestOptions(headers = {}, method = 'GET') {
    const Token = await this._getAccessToken();
    headers['authorization'] = 'Bearer ' + Token;
    return {
      'method': method,
      'headers': headers
    };
  }

  // Returns an access token: per-drive creds if configured, else global
  async _getAccessToken() {
    const c = this.root.client_id && this.root.client_secret && this.root.refresh_token
      ? this.root
      : (this.root.service_account && this.root.service_account_json ? this.root : null);
    if (!c) return getAccessToken();
    // Per-drive token cache stored on the instance
    if (this._token_expiry && this._token_expiry > Date.now()) return this._access_token;
    const url = 'https://www.googleapis.com/oauth2/v4/token';
    const headers = { 'Content-Type': 'application/x-www-form-urlencoded' };
    let post_data;
    if (c.service_account && c.service_account_json) {
      const jwttoken = await JSONWebToken.generateGCPToken(c.service_account_json);
      post_data = { grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwttoken };
    } else {
      post_data = { client_id: c.client_id, client_secret: c.client_secret, refresh_token: c.refresh_token, grant_type: 'refresh_token' };
    }
    let response;
    for (let i = 0; i < 3; i++) {
      response = await fetch(url, { method: 'POST', headers, body: enQuery(post_data) });
      if (response.ok) break;
      await sleep(800 * (i + 1));
    }
    if (!response.ok) {
      throw new Error(`Per-drive token fetch failed with status ${response.status}`);
    }
    const obj = await response.json();
    if (!obj.access_token) {
      throw new Error('Per-drive token response missing access_token');
    }
    this._access_token = obj.access_token;
    this._token_expiry = Date.now() + 3500 * 1000;
    return this._access_token;
  }


  /*sleep(ms) {
    return new Promise(function(resolve, reject) {
      let i = 0;
      setTimeout(function() {
        console.log('sleep' + ms);
        i++;
        if (i >= 2) reject(new Error('i>=2'));
        else resolve(i);
      }, ms);
    })
  }*/
}
// end of class googleDrive
const drive = new googleDrive(authConfig, 0);

// Walk up the parents of a Drive ID to the nearest configured root.
// Returns { order, path }, or null when it is outside every root or can't be
// resolved. Callers must treat null as "no access".
async function locateId(id) {
  if (typeof id !== 'string' || !/^[A-Za-z0-9_-]+$/.test(id)) return null;
  const rootIndex = item_id => {
    const i = drive_list.indexOf(item_id);
    return i < 0 && item_id === authConfig.user_drive_real_root_id ? drive_list.indexOf('root') : i;
  };
  // Roots without their own credentials all see the same files: try those once.
  const hasOwnCreds = gd => gd.root.client_id || gd.root.service_account;
  const clients = gds.filter((gd, i) => hasOwnCreds(gd) || gds.findIndex(g => !hasOwnCreds(g)) === i);
  for (const gd of clients) {
    let path = '';
    let current = id;
    for (let depth = 0; current && depth < 50; depth++) {
      const order = rootIndex(current);
      if (order >= 0) return { order, path: path || '/' };
      const item = await gd.findItemById(current);
      if (!item || !item.id) break;
      const is_folder = depth > 0 || item.mimeType === DriveFixedTerms.folder_mime_type;
      path = '/' + encodeURIComponent(item.name) + (path || (is_folder ? '/' : ''));
      current = item.parents && item.parents[0];
    }
  }
  return null;
}

async function download(id, range = '', inline, exportFmt = null) {
  // Short-circuit: if this is the primary domain and downloads go through a secondary domain,
  // serve the "downloads disabled" page immediately — no Google API call needed.
  if (uiConfig.second_domain_for_dl === true) {
    let res = await fetch(cdn_base + '/assets/disable_download.html');
    return new Response(await res.text(), {
      headers: { "content-type": "text/html;charset=UTF-8" },
    });
  }
  const requestOption = await drive.requestOptions();
  const file = await drive.findItemById(id);
  if (!file || !file.name) {
    return new Response(`{"error":"Unable to Find this File, Try Again."}`, {
      status: 404,
      headers: {
        "content-type": "application/json",
        "Access-Control-Allow-Origin": authConfig.cors_domain,
      }
    });
  }
  // Handle Google Workspace files via the export API
  const exportEntry = GDOC_EXPORT_FORMATS[file.mimeType];
  if (exportEntry) {
    const targetFmt = exportFmt
      ? exportEntry.formats.find(f => f.ext === exportFmt) || exportEntry.formats[0]
      : exportEntry.formats[0];
    const exportUrl = `https://www.googleapis.com/drive/v3/files/${id}/export?mimeType=${encodeURIComponent(targetFmt.mime)}`;
    const res = await fetch(exportUrl, requestOption);
    if (!res.ok) {
      const details = await res.text();
      return new Response(details, { status: res.status, headers: { "content-type": "text/plain;charset=UTF-8" } });
    }
    const exportRes = new Response(res.body, res);
    const exportName = `${file.name}.${targetFmt.ext}`;
    exportRes.headers.set("Content-Disposition", inline ? 'inline' : `attachment; filename*=UTF-8''${encodeURIComponent(exportName)}`);
    exportRes.headers.set("Content-Type", targetFmt.mime);
    authConfig.enable_cors_file_down && exportRes.headers.append('Access-Control-Allow-Origin', '*');
    return exportRes;
  }
  const url = `https://www.googleapis.com/drive/v3/files/${id}?alt=media`;
  if (range) requestOption.headers['Range'] = range;
  let res;
  for (let i = 0; i < 3; i++) {
    res = await fetch(url, requestOption);
    if (res.ok) {
      break;
    }
    await sleep(800 * (i + 1));
  }
  if (res.ok) {
    const {
      headers
    } = res = new Response(res.body, res);
    headers.set("Content-Disposition", `attachment; filename*=UTF-8''${encodeURIComponent(file.name)}`);
    if (res.status !== 206 && file.size) headers.set("Content-Length", file.size);
    authConfig.enable_cors_file_down && headers.append('Access-Control-Allow-Origin', '*');
    inline === true && headers.set('Content-Disposition', 'inline');
    return res;
  } else if (res.status == 404) {
    return new Response(not_found, {
      status: 404,
      headers: {
        "content-type": "text/html;charset=UTF-8",
      },
    });
  } else if (res.status == 403) {
    const details = await res.text();
    return new Response(details, {
      status: 403,
      headers: {
        "content-type": "text/html;charset=UTF-8",
      },
    });
  } else {
    const details = await res.text();
    return new Response(details, {
      status: res.status,
      headers: { "content-type": "text/plain;charset=UTF-8" }
    });
  }
}
// ===== src/router.js =====
/* ============================================================
   ROUTER
   ------------------------------------------------------------
   Main request dispatcher and the JSON API handlers it calls
   into. Fully replaced by every upstream update — you never
   edit this file by hand.
   ============================================================ */




// start handlerequest
async function handleRequest(request, event) {
  const region = request.headers.get('cf-ipcountry');
  const asn_servers = request.cf?.asn;
  const referer = request.headers.get("Referer");
  const user_ip = request.headers.get("CF-Connecting-IP");
  const url = new URL(request.url);
  const path = url.pathname;
  const hostname = url.hostname;
  if (path == '/sw.js') {
    let swResp = await fetch(cdn_base + '/sw.js');
    if (!swResp.ok) {
      return new Response('// service worker unavailable', {
        status: 200,
        headers: { 'Content-Type': 'application/javascript; charset=utf-8' }
      });
    }
    const swData = await swResp.text();
    return new Response(swData, {
      status: 200,
      headers: {
        'Content-Type': 'application/javascript; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Service-Worker-Allowed': '/',
      }
    });
  }
  if (path == '/app.js') {
    // Debug endpoint — only available outside production to avoid login bypass
    if (environment === 'production') {
      return new Response('Not found.', { status: 404 });
    }
    const js = await fetch('https://gitlab.com/GoogleDriveIndex/Google-Drive-Index/-/raw/dev/src/app.js', {
      method: 'GET',
    });
    if (!js.ok) {
      return new Response('// app.js fetch failed', {
        status: 200,
        headers: { 'Content-Type': 'application/javascript; charset=utf-8' }
      });
    }
    const data = await js.text();
    return new Response(data, {
      status: 200,
      headers: {
        'Content-Type': 'application/javascript; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Credentials': 'true',
      }
    });
  }
  if (path == '/logout') {
    const response = new Response("", {});
    response.headers.set('Set-Cookie', `session=; path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`);
    authConfig.roots.forEach((_, i) => {
      response.headers.append('Set-Cookie', `access_${i}=; path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`);
    });
    response.headers.set("Refresh", `0; url=${authConfig.require_login_for_site ? '/login' : '/'}`);
    return response;
  }
  // /findpath is handled after gds init below
  if (authConfig.enable_login) {
    const login_database = authConfig.login_database.toLowerCase();
    // Serve the login page directly for GET /login to avoid redirect loops
    if (request.method === 'GET' && path === '/login') {
      return login();
    }
    //console.log("Login Enabled")
    const needs_site_login = path == '/download.aspx' ? authConfig.disable_anonymous_download : authConfig.require_login_for_site;
    if (path == '/download.aspx' && !needs_site_login) {
      console.log("Anonymous Download");
    } else if (path == '/google_callback') {
      // Extract the authorization code from the query parameters
      const code = url.searchParams.get('code');
      if (!code) {
        return new Response('Missing authorization code.', {
          status: 400
        });
      }

      // Use the authorization code to obtain access token and ID token		
      const response = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          code,
          client_id: authConfig.google_client_id_for_login,
          client_secret: authConfig.google_client_secret_for_login,
          redirect_uri: authConfig.redirect_domain + '/google_callback',
          grant_type: 'authorization_code',
        }),
      });

      const data = await response.json();
      if (response.ok) {
        const idToken = data.id_token;
        const decodedIdToken = await decodeJwtToken(idToken);
        const username = decodedIdToken.email;
        let kv_key;
        let user_found = false;
        // Check if user email exist in the list
        if (login_database == 'kv') {
          kv_key = await ENV.get(username);
          user_found = kv_key !== null;
        } else if (login_database == 'd1') {
          // Requires D1 binding named DB in wrangler.toml (Workers Paid plan)
          const row = await DB.prepare('SELECT username FROM users WHERE username = ?').bind(username).first();
          user_found = row !== null;
        } else if (login_database == 'hyperdrive') {
          // Hyperdrive requires ES Module format worker (export default { fetch }).
          // This service-worker format does not support it. See README for migration guide.
          return new Response('', {
            status: 302,
            headers: { 'Location': '/login?error=Hyperdrive+login_database+not+supported+in+service-worker+format.+See+README.' }
          });
        } else if (login_database == 'mongodb') {
          // to be implemented later
        } else { // local database
          for (let i = 0; i < authConfig.users_list.length; i++) {
            if (authConfig.users_list[i].username == username) {
              user_found = true;
              console.log("User Found");
              break;
            }
          }
        }
        if (!user_found) {
          const response = new Response('', {});
          response.headers.set('Set-Cookie', `session=; path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`);
          response.headers.set('Refresh', '0; url=/login?error=Account+not+authorised');
          return response;
        }
        const current_time = Date.now(); // this results in a timestamp of the number of milliseconds since epoch.
        const session_time = current_time + 86400000 * authConfig.login_days;
        // kv_key is only defined when using KV database; use empty string for local/other DB modes
        const encryptedSession = `${await encryptString(username)}|${await encryptString(kv_key || '')}|${await encryptString(session_time.toString())}`;
        if (authConfig.single_session) {
          await ENV.put(username + '_session', encryptedSession);
        }
        if (authConfig.ip_changed_action && user_ip) {
          await ENV.put(username + '_ip', user_ip);
        }
        const response = new Response('', {
          status: 302,
          headers: {
            'Location': '/',
            'Set-Cookie': `session=${encryptedSession}; path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${86400 * authConfig.login_days}`,
          }
        });
        return response;
      } else {
        const response = new Response('', { status: 302 });
        response.headers.set('Set-Cookie', `session=; path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`);
        response.headers.set('Location', '/login?error=Invalid+Token');
        return response;
      }
} else if (authConfig.enable_login && request.method === 'POST' && path === '/login') {
      console.log("POST Request for Login");
      const formdata = await request.formData();
      const username = formdata.get('username');
      const password = formdata.get('password');
      const rootField = formdata.get('root');
      let user_found = false;
      let redirectTo = '/';

      // Roots this username/password pair unlocks
      const unlocked = authConfig.roots
        .map((r, i) => (r.auth && Object.hasOwn(r.auth, username) && r.auth[username] === password ? i : -1))
        .filter(i => i >= 0);
      if (rootField) {
        // Login page of one protected root: the pair must be valid for that root
        user_found = unlocked.includes(Number(rootField));
        redirectTo = `/${Number(rootField)}/`;
      } else if (unlocked.length) {
        user_found = true;
        if (unlocked.length === 1) redirectTo = `/${unlocked[0]}/`;
      }

      // Fallback to global login/database if per-root auth not used or failed
      if (!user_found && !rootField) {
        if (login_database == 'kv') {
          const kv_key = await ENV.get(username);
          if (kv_key !== null) {
            user_found = kv_key == password;
          }
        } else if (login_database == 'd1') {
          const row = await DB.prepare('SELECT password FROM users WHERE username = ?').bind(username).first();
          if (row) user_found = row.password === password;
        } else if (login_database == 'hyperdrive') {
          return new Response(JSON.stringify({ ok: false, message: 'Hyperdrive login_database is not supported in service-worker format. See README for migration guide.' }), {
            status: 501, headers: { 'Content-Type': 'application/json; charset=utf-8' }
          });
        } else if (login_database == 'mongodb') {
          // to be implemented later
        } else { // local database
          for (let i = 0; i < authConfig.users_list.length; i++) {
            if (authConfig.users_list[i].username == username && authConfig.users_list[i].password == password) {
              user_found = true;
              break;
            }
          }
        }
      }

      if (!user_found) {
        return new Response(JSON.stringify({ ok: false, message: 'Invalid username or password.' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json; charset=utf-8' }
        });
      }
      const current_time = Date.now();
      const session_time = current_time + 86400000 * authConfig.login_days;
      const encryptedSession = `${await encryptString(username)}|${await encryptString(password)}|${await encryptString(session_time.toString())}`;
      if (authConfig.single_session) {
        await ENV.put(username + '_session', encryptedSession);
      }
      if (authConfig.ip_changed_action && user_ip) {
        await ENV.put(username + '_ip', user_ip);
      }
      const response = new Response(JSON.stringify({ ok: true, redirect: redirectTo }), {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8' }
      });
      for (const name of ['session', ...unlocked.map(i => `access_${i}`)]) {
        response.headers.append('Set-Cookie', `${name}=${encryptedSession}; path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${86400 * authConfig.login_days}`);
      }
      return response;
    } else if (needs_site_login) {
      // Validate session for all other requests (GET, POST API calls, etc.)
      const cookie = request.headers.get('cookie');
      if (cookie && cookie.includes('session=')) {
        const sessionMatch = cookie.match(/(?:^|;\s*)session=([^;]*)/);
        const session = sessionMatch ? sessionMatch[1].trim() : null;
        if (session == 'null' || session == '' || session == null) {
          if (request.method === 'POST') {
            return new Response(JSON.stringify({ ok: false, message: 'Session expired. Please log in again.' }), {
              status: 401,
              headers: { 'Content-Type': 'application/json; charset=utf-8' }
            });
          }
          return login();
        }
        let username;
        try {
          username = await decryptString(session.split('|')[0]);
        } catch (_) {
          if (request.method === 'POST') {
            return new Response(JSON.stringify({ ok: false, message: 'Invalid session. Please log in again.' }), {
              status: 401,
              headers: { 'Content-Type': 'application/json; charset=utf-8' }
            });
          }
          return login();
        }
        if (authConfig.single_session) {
          const kv_session = await ENV.get(username + '_session');
          if (kv_session != session) {
            const response = new Response('User Logged in Someplace Else!', {
              headers: { 'Set-Cookie': `session=; path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0` }
            });
            response.headers.set("Refresh", "1; url=/login?error=User+Logged+in+Someplace+Else");
            return response;
          }
        }
        if (authConfig.ip_changed_action && user_ip) {
          const kv_ip = await ENV.get(username + '_ip');
          if (kv_ip != user_ip) {
            const response = new Response('IP Changed! Login Required', {
              headers: { 'Set-Cookie': `session=; path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0` }
            });
            response.headers.set("Refresh", "1; url=/login?error=IP+Changed+Login+Required");
            return response;
          }
        }
        let session_time;
        try {
          session_time = await decryptString(session.split('|')[2]);
        } catch (_) {
          if (request.method === 'POST') {
            return new Response(JSON.stringify({ ok: false, message: 'Invalid session. Please log in again.' }), {
              status: 401,
              headers: { 'Content-Type': 'application/json; charset=utf-8' }
            });
          }
          return login();
        }
        const current_time = Date.now();
        if (Number(session_time) < current_time) {
          const response = new Response('Session Expired!', {
            headers: { 'Set-Cookie': `session=; path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0` }
          });
          response.headers.set("Refresh", "1; url=/login?error=Session+Expired");
          return response;
        }
        let user_found = false;
        if (login_database == 'kv') {
          const kv_key = await ENV.get(username);
          user_found = kv_key !== null && kv_key !== undefined;
        } else if (login_database == 'd1') {
          // Requires D1 binding named DB in wrangler.toml (Workers Paid plan)
          const row = await DB.prepare('SELECT username FROM users WHERE username = ?').bind(username).first();
          user_found = row !== null;
        } else if (login_database == 'hyperdrive') {
          // Hyperdrive requires ES Module format worker (export default { fetch }).
          // This service-worker format does not support it. See README for migration guide.
          return new Response('', {
            status: 302,
            headers: { 'Location': '/login?error=Hyperdrive+login_database+not+supported+in+service-worker+format.+See+README.' }
          });
        } else if (login_database == 'mongodb') {
          // to be implemented later
        } else { // local database
          for (let i = 0; i < authConfig.users_list.length; i++) {
            if (authConfig.users_list[i].username == username) {
              user_found = true;
              break;
            }
          }
          if (!user_found) user_found = authConfig.roots.some(r => r.auth && Object.hasOwn(r.auth, username));
        }
        if (!user_found) {
          const response = new Response('Invalid User! Something Wrong', {});
          response.headers.set('Set-Cookie', `session=; path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`);
          response.headers.set("Refresh", "1; url=/login?error=Invalid+User");
          return response;
        }
      } else {
        if (request.method === 'POST') {
          return new Response(JSON.stringify({ ok: false, message: 'Authentication required. Please log in.' }), {
            status: 401,
            headers: { 'Content-Type': 'application/json; charset=utf-8' }
          });
        }
        return login();
      }
    }
  }

  if (gds.length === 0) {
    for (let i = 0; i < authConfig.roots.length; i++) {
      const gd = new googleDrive(authConfig, i);
      await gd.init();
      gds.push(gd);
    }
    const tasks = [];
    gds.forEach(gd => {
      tasks.push(gd.initRootType());
    });
    for (const task of tasks) {
      await task;
    }
  }

  let gd;

  function redirectToIndexPage() {
    return new Response('', {
      status: 302,
      headers: {
        'Location': `${url.origin}/0/`
      }
    });
  }

  if (region && blocked_region.includes(region.toUpperCase())) {
    return new Response(asn_blocked, {
      status: 403,
      headers: {
        "content-type": "text/html;charset=UTF-8",
      },
    });
  } else if (asn_servers && blocked_asn.includes(asn_servers)) {
    return new Response(asn_blocked, {
      headers: {
        'content-type': 'text/html;charset=UTF-8'
      },
      status: 403
    });
  } else if (path == '/' && url.searchParams.has('driveid')) {
    // Cross-drive ID lookup: /?driveid=GOOGLE_DRIVE_ID[&view=true]
    const raw_id = url.searchParams.get('driveid');
    if (raw_id) {
      return redirectToId(request, url, raw_id);
    }
    return new Response(homepage, {
      status: 200,
      headers: { "content-type": "text/html;charset=UTF-8" },
    });
  } else if (path == '/findpath') {
    return redirectToId(request, url, url.searchParams.get('id'));
  } else if (path == '/') {
    return new Response(homepage, {
      status: 200,
      headers: {
        "content-type": "text/html;charset=UTF-8",
      },
    });
  } else if (path == '/fallback') {
    return new Response(html(0, {
      is_search_page: false,
      root_type: 1
    }), {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8'
      }
    });
  } else if (path == '/download.aspx') {
    console.log("Download.aspx started");
    let file, expiry;
    try {
      file = await decryptString(url.searchParams.get('file'));
      expiry = await decryptString(url.searchParams.get('expiry'));
    } catch (_) {
      return new Response('Invalid Request!', {
        status: 400,
        headers: { "content-type": "text/html;charset=UTF-8" }
      });
    }
    if (Number(expiry) < Date.now()) {
      return new Response('Link Expired!', {
        status: 401,
        headers: { "content-type": "text/html;charset=UTF-8" }
      });
    }
    let integrity_result = false;
    if (authConfig['enable_ip_lock'] && user_ip) {
      const integrity = await genIntegrity(`${file}|${expiry}|${user_ip}`);
      const mac = url.searchParams.get('mac');
      integrity_result = await checkintegrity(mac, integrity);
    } else {
      const integrity = await genIntegrity(`${file}|${expiry}`);
      const mac = url.searchParams.get('mac');
      integrity_result = await checkintegrity(mac, integrity);
    }
    if (integrity_result) {
      const range = request.headers.get('Range');
      const inline = 'true' === url.searchParams.get('inline');
      const fmt = url.searchParams.get('fmt') || null;
      return download(file, range, inline, fmt);
    } else {
      return new Response('Invalid Request!', {
        status: 401,
        headers: {
          "content-type": "text/html;charset=UTF-8",
        },
      });
    }
  }

  if (path == '/copy' && request.method === 'POST') {
    // Copy a file to the user's own Google Drive folder.
    // Writes with the owner's credentials, so never open to anonymous visitors.
    if (!await isLoggedIn(request)) {
      return new Response(JSON.stringify({ error: { message: 'Login required' } }), {
        status: 401, headers: { 'Content-Type': 'application/json;charset=UTF-8' }
      });
    }
    // Requires: service account added to source folder, or shared file access
    const formText = await request.text();
    const formdata = new URLSearchParams(formText);
    const encrypted_id = formdata.get('id');
    const root_id = formdata.get('root_id');
    if (!encrypted_id || !root_id) {
      return new Response(JSON.stringify({ error: { message: 'Missing id or root_id' } }), {
        status: 400, headers: { 'Content-Type': 'application/json;charset=UTF-8' }
      });
    }
    let file_id;
    try {
      file_id = await decryptString(encrypted_id);
    } catch (_) {
      return new Response(JSON.stringify({ error: { message: 'Invalid file ID' } }), {
        status: 400, headers: { 'Content-Type': 'application/json;charset=UTF-8' }
      });
    }
    const { denied } = await authorizeId(request, file_id);
    if (denied) return denied;
    const copyUrl = `https://www.googleapis.com/drive/v3/files/${file_id}/copy?supportsAllDrives=true`;
    const gd0 = gds[0];
    const reqOpts = await gd0.requestOptions({ 'Content-Type': 'application/json' }, 'POST');
    reqOpts.body = JSON.stringify({ parents: [root_id] });
    const copyResp = await fetch(copyUrl, reqOpts);
    const copyData = await copyResp.json();
    return new Response(JSON.stringify(copyData), {
      status: copyResp.ok ? 200 : copyResp.status,
      headers: { 'Content-Type': 'application/json;charset=UTF-8', 'Access-Control-Allow-Origin': authConfig.cors_domain }
    });
  }

  if (authConfig['direct_link_protection']) {
    if (referer == null) {
      return new Response(directlink, {
        headers: {
          'content-type': 'text/html;charset=UTF-8'
        },
        status: 401
      });
    } else if (referer.includes(hostname)) {
      console.log("Refer Detected");
    } else {
      return new Response(directlink, {
        headers: {
          'content-type': 'text/html;charset=UTF-8'
        },
        status: 401
      });
    }
  }


  const seg = path.split('/')[1] || '';
  const m = /^([A-Za-z0-9_-]+)(?::([a-zA-Z0-9]*))?$/.exec(seg);
  if (!m) return redirectToIndexPage();
  const order = /^\d+$/.test(m[1]) ? Number(m[1]) : gds.findIndex(g => g.root.slug === m[1]);
  if (!(order >= 0 && order < gds.length)) return redirectToIndexPage();
  gd = gds[order];
  // Pages and files live at /N/path (slugs redirect there). The colon form is
  // only for the hosted frontend's API calls, /N:command.
  let command = m[2] || '';
  const rest = path.slice(seg.length + 1);
  const is_api_call = command && m[1] === String(order) && (request.method === 'POST' || command !== 'search');
  if (seg.includes(':') && !is_api_call) {
    return new Response(not_found, { status: 404, headers: { 'content-type': 'text/html;charset=UTF-8' } });
  }
  if (!command && (seg !== String(order) || !rest)) {
    return Response.redirect(url.origin + `/${order}${rest || '/'}` + url.search, request.method === 'POST' ? 307 : 302);
  }
  if (!command && rest === '/search' && request.method !== 'POST' && url.searchParams.has('q')) command = 'search';
  const rootAuthResponse = !command && isOpenDirectLink(request, url, gd) ? null : await gd.accessDenied(request);
  if (rootAuthResponse) return rootAuthResponse;
  if (command) {
    if (command === 'search') {
      if (request.method === 'POST') {
        return handleSearch(request, gd, user_ip);
      } else {
        const params = url.searchParams;
        return new Response(html(gd.order, {
          q: (params.get("q") || '').replace(/'/g, "").replace(/"/g, ""),
          is_search_page: true,
          root_type: gd.root_type
        }), {
          status: 200,
          headers: {
            'Content-Type': 'text/html; charset=utf-8'
          }
        });
      }
    } else if (command === 'id2path' && request.method === 'POST') {
      return handleId2Path(request);
    } else if (command === 'fallback' && request.method === 'POST') {
      const formdata = await request.json();
      let id;
      try {
        id = await decryptString(formdata.id);
      } catch (_) {
        return new Response(JSON.stringify({ error: { message: 'Invalid ID' } }), {
          status: 400, headers: { 'Content-Type': 'application/json;charset=UTF-8' }
        });
      }
      const { denied } = await authorizeId(request, id);
      if (denied) return denied;
      const type = formdata.type;
      if (type && type == 'folder') {
        const page_token = formdata.page_token || null;
        const page_index = formdata.page_index || 0;
        const details = await gd._list_gdrive_files(id, page_token, page_index);
        if (!details || !details.data || !Array.isArray(details.data.files)) {
          return new Response(JSON.stringify({ nextPageToken: null, curPageIndex: 0, data: { files: [] } }), {
            headers: { 'Content-Type': 'application/json;charset=UTF-8' }
          });
        }
        for (const file of details.data.files) {
          if (file.mimeType != 'application/vnd.google-apps.folder') {
            file.link = await generateLink(file.id, user_ip);
          }
          file.driveId = await encryptString(file.driveId || '');
          file.id = await encryptString(file.id);
        }
        return new Response(JSON.stringify(details), {
          headers: { 'Content-Type': 'application/json;charset=UTF-8' }
        });
      }
      const details = await gd.findItemById(id);
      if (!details || !details.id) {
        return new Response(JSON.stringify({ error: { message: 'File not found' } }), {
          status: 404, headers: { 'Content-Type': 'application/json;charset=UTF-8' }
        });
      }
      details.link = await generateLink(details.id, user_ip);
      details.id = formdata.id;
      if (Array.isArray(details.parents) && details.parents.length > 0) {
        details.parents[0] = null;
      }
      return new Response(JSON.stringify(details), {
        headers: { 'Content-Type': 'application/json;charset=UTF-8' }
      });
    } else if (command === 'findpath' && request.method === 'GET') {
      return redirectToId(request, url, url.searchParams.get('id'));
    } else if (command === 'quota' && request.method === 'GET') {
      // Includes the owner's name and email
      if (!await isLoggedIn(request)) {
        return new Response(JSON.stringify({ error: 'Login required' }), {
          status: 401, headers: { 'Content-Type': 'application/json;charset=UTF-8' }
        });
      }
      const requestOption = await gd.requestOptions();
      const res = await fetch('https://www.googleapis.com/drive/v3/about?fields=storageQuota,user', requestOption);
      if (!res.ok) {
        return new Response(JSON.stringify({ error: 'Failed to fetch quota' }), {
          status: res.status,
          headers: { 'Content-Type': 'application/json;charset=UTF-8' }
        });
      }
      const data = await res.json();
      return new Response(JSON.stringify(data), {
        headers: { 'Content-Type': 'application/json;charset=UTF-8' }
      });
    }
  }



  //path = path.replace(gd.url_path_prefix, '') || '/';
  if (request.method == 'POST') {
    return apiRequest(request, gd, user_ip);
  }

  const action = url.searchParams.get('a');
  if (path.slice(-1) == '/' || action != null) {
    return new Response(html(gd.order, {
      root_type: gd.root_type
    }), {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8'
      }
    });
  } else {
    /*if (path.split('/').pop().toLowerCase() == ".password") {
      return  new Response("", {
        status: 404
      });
    }*/
    console.log(path);
    const file = await gd.get_single_file(path.replace(gd.url_path_prefix, ''));
    console.log(file);
    const range = request.headers.get('Range');
    const inline = 'true' === url.searchParams.get('inline');
    if (!file || !file.id) {
      return new Response(not_found, { status: 404, headers: { 'content-type': 'text/html;charset=UTF-8' } });
    }
    return download(file.id, range, inline);

  }



}

async function apiRequest(request, gd, user_ip) {
  const url = new URL(request.url);
  let path = url.pathname;
  path = path.replace(gd.url_path_prefix, '') || '/';
  console.log("handling apirequest: " + path);
  const option = {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*'
    }
  };

  if (path.slice(-1) == '/') {
    const requestData = await request.json();
    const list_result = await gd.request_list_of_files(
      path,
      requestData.page_token || null,
      Number(requestData.page_index) || 0
    );

    if (authConfig['enable_password_file_verify']) {
      const password = await gd.password(path);
      // console.log("dir password", password);
      if (password && password.replace("\n", "") !== requestData.password) {
        const html = `Y29kZWlzcHJvdGVjdGVk=0Xfi4icvJnclBCZy92dzNXYwJCI6ISZnF2czVWbiwSMwQDI6ISZk92YisHI6IicvJnclJyeYmFzZTY0aXNleGNsdWRlZA==`;
        return new Response(html, option);
      }
    }

    const files = await Promise.all(list_result.data.files.map(async (file) => {
      const {
        driveId,
        id,
        mimeType,
        ...fileWithoutId
      } = file;

      const encryptedId = await encryptString(id);
      const encryptedDriveId = await encryptString(driveId);

      // Clean direct link: /N/folder/file.ext (served by the path handler)
      let link = null;
      if (mimeType !== 'application/vnd.google-apps.folder') {
        link = url.pathname + encodeURIComponent(fileWithoutId.name);
      }

      return {
        ...fileWithoutId,
        id: encryptedId,
        driveId: encryptedDriveId,
        mimeType: mimeType,
        link: link,
      };
    }));


    const encryptedFiles = { ...list_result, data: { ...list_result.data, files } };
	const data = JSON.stringify(encryptedFiles);
    return new Response(data, {
		status: 200,
		headers: {
			'Access-Control-Allow-Origin': '*',
			'Content-Type': 'application/json;charset=UTF-8'

		}
	});
  } else {
    const file_json = await gd.get_single_file(path);
    if (!file_json) {
      return new Response(JSON.stringify({ error: 'File not found' }), {
        status: 404,
        headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json;charset=UTF-8' }
      });
    }
    const {
      driveId,
      id,
      ...fileWithoutId
    } = file_json;

    const encryptedId = await encryptString(id);
    const encryptedDriveId = await encryptString(driveId);
    const link = url.pathname;
    const encryptedFile = {
      ...fileWithoutId,
      id: encryptedId,
      driveId: encryptedDriveId,
      link: link,
    };

    const encryptedFiles = encryptedFile;

	const data = JSON.stringify(encryptedFiles);
    return new Response(data, {
		status: 200,
		headers: {
			'Access-Control-Allow-Origin': '*',
			'Content-Type': 'application/json;charset=UTF-8'

		}
	});
  }
}

// deal with search
async function handleSearch(request, gd, user_ip = '') {
  const option = {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json;charset=UTF-8'
    }
  };
  const requestData = await request.json();
  const q = requestData.q || '';
  const pageToken = requestData.page_token || null;
  const pageIndex = Number(requestData.page_index) || 0;
  if (q == '') return new Response(JSON.stringify({
    "nextPageToken": null,
    "curPageIndex": 0,
    "data": {
      "files": []
    }
  }), option);
  const searchResult = await gd.searchFilesinDrive(q, pageToken, pageIndex);
  if (!searchResult.data || !searchResult.data.files) {
    return new Response(JSON.stringify({ nextPageToken: null, curPageIndex: 0, data: { files: [] } }), option);
  }
  // Search can match files outside this root: keep only those the user may open.
  const allowed = await Promise.all(searchResult.data.files.map(async (file) => {
    if (file.driveId && file.driveId === gd.root.id) return true;
    try {
      return !(await authorizeId(request, file.id, gd)).denied;
    } catch (_) {
      return false;
    }
  }));
  searchResult.data.files = searchResult.data.files.filter((_, i) => allowed[i]);
  searchResult.data.files = await Promise.all(searchResult.data.files.map(async (file) => {
    const {
      driveId,
      id,
      ...fileWithoutId
    } = file;

    const encryptedId = await encryptString(id);
    const encryptedDriveId = await encryptString(driveId);
    const link = await generateLink(id, user_ip);
    // rootIdx encoding:
    //  >= 0  file's driveId matches authConfig.roots[rootIdx] — navigate to that root
    //  -1    no driveId (My Drive file) — need parent-chain walk to find folder roots
    //  -2    has driveId but it's NOT in roots — skip id2path, go straight to fallback
    const driveIdx = driveId ? drive_list.indexOf(driveId) : -1;
    const rootIdx = driveId ? (driveIdx >= 0 ? driveIdx : -2) : -1;
    return {
      ...fileWithoutId,
      id: encryptedId,
      driveId: encryptedDriveId,
      rootIdx,
      link: link,
    };
  }));
  return new Response(JSON.stringify(searchResult), option);
}

async function handleId2Path(request) {
  const option = {
    status: 200,
    headers: {
      "content-type": "application/json",
      "Access-Control-Allow-Origin": authConfig.cors_domain,
      "Access-Control-Allow-Methods": "GET,HEAD,POST,OPTIONS",
    }
  };
  try {
    const data = await request.json();
    const id = await decryptString(data.id);
    const { found, denied } = await authorizeId(request, id);
    if (denied) return denied;
    const jsonpath = JSON.stringify({ path: '/' + found.order + found.path });
    console.log(jsonpath);
    return new Response(jsonpath, option);
  } catch (error) {
    console.log(error);
    const isBadInput = error.name === 'InvalidCharacterError' || error.message?.includes('atob') || error.message?.includes('base64');
    return new Response(JSON.stringify({ message: isBadInput ? 'Invalid encrypted ID' : 'Request Failed or Path Not Found', error: String(error) }), {
      status: isBadInput ? 400 : 500,
      headers: {
        "content-type": "application/json",
        "Access-Control-Allow-Origin": authConfig.cors_domain,
        "Access-Control-Allow-Methods": "GET,HEAD,POST,OPTIONS",
      }
    });
  }
}

// With protect_file_link: false, /N/folder/file.ext works without a password.
// Folders, search, ?a=view pages and API calls stay behind the root's auth.
function isOpenDirectLink(request, url, gd) {
  if (gd.root.protect_file_link || !['GET', 'HEAD'].includes(request.method)) return false;
  const path = url.pathname;
  if (!path.startsWith(`${gd.url_path_prefix}/`) || path.endsWith('/') || url.searchParams.has('a')) return false;
  try {
    return decodeURIComponent(path.split('/').pop()).toLowerCase() !== '.password';
  } catch (_) {
    return false;
  }
}

// True when the visitor has unlocked at least one protected root.
async function isLoggedIn(request) {
  const checks = await Promise.all(authConfig.roots.map((_, i) => hasRootAccess(request, i)));
  return checks.includes(true);
}

// Every lookup by Drive ID must pass through here. An ID outside all roots is
// "not found"; one inside a protected root needs that root's password.
// `current` is a root the caller has already been authorized for.
async function authorizeId(request, id, current = null) {
  const found = await locateId(id);
  if (!found) {
    return {
      denied: new Response(JSON.stringify({ path: null, error: { message: 'File not found' } }), {
        status: 404,
        headers: { 'Content-Type': 'application/json;charset=UTF-8' }
      })
    };
  }
  const owner = gds[found.order];
  return { found, denied: owner === current ? null : await owner.accessDenied(request) };
}

async function redirectToId(request, url, id) {
  if (!id) {
    return new Response(JSON.stringify({ error: 'Missing id parameter' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json;charset=UTF-8' }
    });
  }
  const { found, denied } = await authorizeId(request, id);
  if (denied) return denied;
  const suffix = url.searchParams.get('view') === 'true' ? '?a=view' : '';
  return Response.redirect(url.origin + '/' + found.order + found.path + suffix, 302);
}

// ===== src/index.js =====
/* ============================================================
   ENTRY POINT
   ------------------------------------------------------------
   Kept in Service Worker syntax (addEventListener, not
   export default) on purpose — that's what makes CLIENT_ID,
   CLIENT_SECRET, REFRESH_TOKEN, CRYPTO_BASE_KEY, and
   HMAC_BASE_KEY available as bare globals from Cloudflare
   Secrets. Switching to `export default { fetch }` would break
   that and require threading `env` through every file instead.
   ============================================================ */

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request, event).catch(
    (err) => { console.error(err.stack); return new Response('Internal Server Error', { status: 500 }); }
  )
  );
});
