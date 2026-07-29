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
import { handleRequest } from './router.js';

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request, event).catch(
    (err) => { console.error(err.stack); return new Response('Internal Server Error', { status: 500 }); }
  )
  );
});
