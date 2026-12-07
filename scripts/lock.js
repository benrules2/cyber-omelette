// Encrypt private posts behind a password, so they can be published without the
// text being readable in this (public) repo or on the site.
//
//   npm run lock
//
// Reads every private/posts/*.md (gitignored), renders its body to HTML, encrypts it
// with AES-256-GCM under a key derived from the password (PBKDF2-SHA256), and writes
// content/posts/<same name>.md: the same frontmatter (marked unlisted) and a body that
// asks for the password and decrypts in the browser.
//
// The password comes from POST_PASSWORD, else private/password. Images and other files
// next to the post are NOT encrypted: anyone who guesses their paths can see them.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { randomBytes, pbkdf2Sync, createCipheriv } from 'crypto';
import { marked } from 'marked';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'private', 'posts');
const OUT = join(ROOT, 'content', 'posts');
const ITER = 600000;

const pwFile = join(ROOT, 'private', 'password');
const password = process.env.POST_PASSWORD
  || (existsSync(pwFile) ? readFileSync(pwFile, 'utf-8').trim() : '');
if (!password) {
  console.error('No password: set POST_PASSWORD or write one to private/password');
  process.exit(1);
}

const UNLOCK = `<form class="locked-form" id="locked-form">
<p>This post is shared privately. Enter the password to read it.</p>
<input type="password" id="locked-pw" autocomplete="current-password" aria-label="Password">
<button type="submit">Open</button>
<p class="locked-err" id="locked-err" hidden>That password didn't work.</p>
</form>
<style>.locked-form{margin:2em 0}.locked-form input{font:inherit;padding:.4em .6em;margin-right:.5em}.locked-form button{font:inherit;padding:.4em 1em;cursor:pointer}.locked-err{color:#c0392b}</style>
<script>
(function () {
  var box = document.getElementById('locked'), form = document.getElementById('locked-form');
  var KEY = 'cyber-omelette-pw';
  function b64(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }
  async function decrypt(pw) {
    var base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
    var key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: b64(box.dataset.salt), iterations: +box.dataset.iter, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    var pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(box.dataset.iv) }, key, b64(box.dataset.ct));
    return new TextDecoder().decode(pt);
  }
  async function open(pw, quiet) {
    var html;
    try { html = await decrypt(pw); } catch (e) {
      if (!quiet) document.getElementById('locked-err').hidden = false;
      return;
    }
    try { localStorage.setItem(KEY, pw); } catch (e) {}
    form.remove();
    box.innerHTML = html;
    box.querySelectorAll('script').forEach(function (old) {
      var s = document.createElement('script');
      if (old.src) s.src = old.src; else s.textContent = old.textContent;
      old.replaceWith(s);
    });
    if (location.hash.length > 1) {
      var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (t) t.scrollIntoView();
    }
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); open(document.getElementById('locked-pw').value); });
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) open(saved, true);
})();
</script>`;

function lock(file) {
  const content = readFileSync(join(SRC, file), 'utf-8');
  const m = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: no frontmatter`);
  let front = m[1];
  if (!/^unlisted:/m.test(front)) front += '\nunlisted: true';
  // Give headings ids, so in-page links like (#creating-your-first-character) work
  const html = marked(m[2]).replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g, (all, n, inner) => {
    const id = inner.replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/gi, '').trim().toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
    return `<h${n} id="${id}">${inner}</h${n}>`;
  });
  const salt = randomBytes(16), iv = randomBytes(12);
  const key = pbkdf2Sync(password, salt, ITER, 32, 'sha256');
  const c = createCipheriv('aes-256-gcm', key, iv);
  const ct = Buffer.concat([c.update(html, 'utf-8'), c.final(), c.getAuthTag()]);
  const box = `<div id="locked" data-iter="${ITER}" data-salt="${salt.toString('base64')}" `
    + `data-iv="${iv.toString('base64')}" data-ct="${ct.toString('base64')}"></div>`;
  writeFileSync(join(OUT, file), `---\n${front}\n---\n\n${box}\n\n${UNLOCK}\n`);
  console.log(`locked ${file} (${Math.round(ct.length / 1024)} KB)`);
}

if (!existsSync(SRC)) { console.log('No private/posts folder: nothing to lock'); process.exit(0); }
readdirSync(SRC).filter(f => f.endsWith('.md')).forEach(lock);
