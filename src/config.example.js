// Software: GDI-JS
// Version: 2.5.9
// Author: Parveen Bhadoo
// Website: https://gdi.js.org

// add multiple serviceaccounts as {}, {}, {}, random account will be selected by each time app is opened.

export const environment = 'production'; // This Variable Decides the environment of the app. 'production' or 'development' or 'local'

export const serviceaccounts = [];
export const randomserviceaccount = serviceaccounts[Math.floor(Math.random() * serviceaccounts.length)]; // DO NOT TOUCH THIS
export const domains_for_dl = ['']; // add multiple cloudflare addresses to balance the load on download/stream servers, eg. ['https://testing.fetchgoogleapi.workers.dev', 'https://testing2.fetchgoogleapi2.workers.dev']
export const domain_for_dl = domains_for_dl[Math.floor(Math.random() * domains_for_dl.length)]; // DO NOT TOUCH THIS
export const blocked_region = ['']; // add regional codes seperated by comma, eg. ['IN', 'US', 'PK']
export const blocked_asn = []; // add ASN numbers from http://www.bgplookingglass.com/list-of-autonomous-system-numbers, eg. [16509, 12345]
export const CDN_VERSION = '2.5.9'; // auto-updated by npm run build
export const authConfig = {
  "siteName": "CDN", // Website name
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
      "password": "superadmin",
    }
  ],
  "roots": [
    {
      "id": "ExampleRootID1",
      "name": "Personal Documents",
      "slug": "personal",
      "protect_file_link": true,
      "auth": { "Example": "example", "superadmin": "superadmin" } /* Remove double slash before "auth" to activate id password protection */
    }, {
      "id": "ExampleRootID2",
      "name": "Temp Dir",
      "slug": "temp",
      "protect_file_link": false,
      "auth": { "Example": "example", "superadmin": "superadmin" } /* Remove double slash before "auth" to activate id password protection */
    }
  ]
};
export const crypto_base_key = CRYPTO_BASE_KEY; // set as a Cloudflare Secret — wrangler secret put CRYPTO_BASE_KEY
export const hmac_base_key = HMAC_BASE_KEY; // set as a Cloudflare Secret — wrangler secret put HMAC_BASE_KEY

// Google Workspace mimeType → export format table
export const GDOC_EXPORT_FORMATS = {
  'application/vnd.google-apps.document':     { name: 'Google Doc',    formats: [{ label: 'PDF',  mime: 'application/pdf', ext: 'pdf' }, { label: 'DOCX', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', ext: 'docx' }, { label: 'TXT', mime: 'text/plain', ext: 'txt' }] },
  'application/vnd.google-apps.spreadsheet':  { name: 'Google Sheet',  formats: [{ label: 'PDF',  mime: 'application/pdf', ext: 'pdf' }, { label: 'XLSX', mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',           ext: 'xlsx' }, { label: 'CSV', mime: 'text/csv', ext: 'csv' }] },
  'application/vnd.google-apps.presentation': { name: 'Google Slides', formats: [{ label: 'PDF',  mime: 'application/pdf', ext: 'pdf' }, { label: 'PPTX', mime: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',   ext: 'pptx' }] },
};
export const uiConfig = {
  "version": CDN_VERSION, // auto-updated by build script — get latest code using generator at https://bdi-generator.hashhackers.com
  "debug_mode": false, // set to true to show a debug panel in the footer with API requests, errors, and page info
  "logo_image": false, // true = logo_link_name is an image URL, false = it is text
  "favicon": 'https://cdn.jsdelivr.net/npm/@googledrive/index@' + CDN_VERSION + '/images/favicon.ico',
  // if logo is true then link otherwise just text for name
  "logo_link_name": authConfig.siteName,
  "fixed_footer": false, // If you want the footer to be flexible or fixed.
  "hide_footer": false,// hides the footer from site entirely.
  "copyright_year": '2026', // auto-detected current year
  "company_name": "CDN", // Name next to copyright
  "company_link": "https://lifaet.github.io", // link of copyright name
  "credit": false, // Set this to true to give us credit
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
  "downloaddomain": domain_for_dl, // Ignore this and set domains at top of this page after service accounts.
  "show_logout_button": authConfig.enable_login ? true : false, // set to true if you want to add logout button
  "show_quota": false, // Set to true to display storage quota usage bar (requires Drive API about.get scope)
};

export const player_config = {
  "player": "movi", // movi || videojs || plyr || dplayer || jwplayer
  "videojs_version": "8.12.0", // Change videojs version in future when needed.
  "plyr_io_version": "3.7.8",
  "movi_src": "https://cdn.jsdelivr.net/npm/movi-player@0.4.1/dist/element.global.js" // movi-player: plays MKV / HEVC / AC-3 in the browser
};

// DON'T TOUCH BELOW THIS UNLESS YOU KNOW WHAT YOU'RE DOING
export const gds = [];
export const drive_list = authConfig.roots.map(it => it.id);
// URL segment of each root: its slug (/msc/...), or its number when it has none
export const root_keys = authConfig.roots.map((r, i) => (r.slug && /^[A-Za-z0-9_-]+$/.test(r.slug) && !/^\d+$/.test(r.slug) ? r.slug : String(i)));
export const cdn_base = 'https://cdn.jsdelivr.net/npm/@googledrive/index@' + CDN_VERSION;
export let app_js_file;
if (environment === 'local') {
  app_js_file = 'http://127.0.0.1:5500/src/app.js';
} else {
  app_js_file = cdn_base + '/src/app.min.js';
}
export const css_file = environment === 'local' ? 'http://127.0.0.1:5500/assets/gdi.css' : cdn_base + '/assets/gdi.min.css';
export const homepage_js_file = environment === 'local' ? 'http://127.0.0.1:5500/assets/homepage.js' : cdn_base + '/assets/homepage.min.js';

// Safely embed any object as JSON inside a <script> tag.
// JSON.stringify alone does not escape "</script>", which allows an attacker
// to break out of the script block by including it in a user-controlled value.
