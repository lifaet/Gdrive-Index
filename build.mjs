// Builds dist/worker.js from src/: one Service Worker script to paste into
// the Cloudflare dashboard. Imports/exports are dropped and every comment is
// removed (src/ keeps its comments).
// Usage: node build.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(fileURLToPath(import.meta.url));
const order = ['config.js', 'utils.js', 'templates.js', 'drive.js', 'router.js', 'index.js'];

function strip(src) {
  let out = '', i = 0, n = src.length;
  const stack = []; // template nesting: brace depth at each ${
  let depth = 0, lastSig = '';
  const kw = /(?:^|[^\w$])(return|typeof|instanceof|in|of|new|delete|void|throw|case|do|else|yield|await)$/;
  function regexAllowed() {
    if (!lastSig) return true;
    if (/[\w$]$/.test(lastSig)) return kw.test(lastSig);
    return !/[)\]}]$/.test(lastSig);
  }
  while (i < n) {
    const c = src[i], d = src[i + 1];
    if (c === '/' && d === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && d === '*') { const e = src.indexOf('*/', i + 2); const body = src.slice(i, e + 2); i = e + 2; if (body.includes('\n')) out += '\n'; else out += ' '; continue; }
    if (c === '"' || c === "'") {
      let j = i + 1; while (j < n && src[j] !== c) { if (src[j] === '\\') j++; j++; }
      out += src.slice(i, j + 1); i = j + 1; lastSig = c; continue;
    }
    if (c === '`' || (c === '}' && stack.length && stack[stack.length - 1] === depth)) {
      if (c === '}') stack.pop();
      let j = i + 1;
      while (j < n) {
        if (src[j] === '\\') { j += 2; continue; }
        if (src[j] === '`') { j++; break; }
        if (src[j] === '$' && src[j + 1] === '{') { j += 2; stack.push(depth); break; }
        j++;
      }
      out += src.slice(i, j); i = j; lastSig = '`'; continue;
    }
    if (c === '/' && regexAllowed()) {
      let j = i + 1, cls = false;
      while (j < n) { const ch = src[j]; if (ch === '\\') { j += 2; continue; } if (ch === '[') cls = true; else if (ch === ']') cls = false; else if (ch === '/' && !cls) break; else if (ch === '\n') break; j++; }
      j++; while (j < n && /[a-z]/i.test(src[j])) j++;
      out += src.slice(i, j); i = j; lastSig = '/'; continue;
    }
    if (c === '{') depth++;
    if (c === '}') depth--;
    out += c;
    if (!/\s/.test(c)) lastSig = (/[\w$]/.test(c) ? (lastSig.match(/[\w$]*$/)[0].length && /[\w$]$/.test(lastSig) ? lastSig : '') + c : c).slice(-20);
    else if (/[\w$]$/.test(lastSig)) lastSig = lastSig + ' ';
    i++;
  }
  // tidy: drop trailing spaces and collapse runs of blank lines
  return out.split('\n').map(l => l.replace(/[ \t]+$/, '')).join('\n').replace(/\n{3,}/g, '\n\n');
}

let out = '';
for (const f of order) {
  let s = fs.readFileSync(path.join(root, 'src', f), 'utf8');
  s = s.replace(/^import\s[\s\S]*?from\s*['"][^'"]+['"];?[ \t]*\r?\n/gm, '');
  s = s.replace(/^export\s*\{[^}]*\};?[ \t]*\r?\n/gm, '');
  s = s.replace(/^export\s+(default\s+)?/gm, '');
  s = strip(s);
  // comments inside the HTML templates' <script>/<style> text: whole-line and after ';'
  s = s.replace(/^[ \t]*\/\/[^\n]*\n/gm, '').replace(/^[ \t]*\/\*[\s\S]*?\*\/[ \t]*\n/gm, '');
  s = s.replace(/;[ \t]+\/\/ [^\n'"`]*$/gm, ';');
  s = s.replace(/^\s*\n/gm, '');
  out += (out ? '\n' : '') + s.trim() + '\n';
}
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'worker.js'), out);
console.log(`dist/worker.js written (${out.split('\n').length} lines)`);
