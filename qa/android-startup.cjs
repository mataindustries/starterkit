#!/usr/bin/env node
/* Android startup checks. Each scenario is a way the page can fail to start on a phone: JavaScript
   off (Android's HTML Viewer, file-manager and mail previews), storage blocked (content:// files),
   older Chrome/WebView APIs missing, an error during startup. The app must either start normally or
   show the bilingual "can't start in this viewer" notice. It must never leave an empty form.

     node qa/android-startup.cjs                 local index.html under the production headers
     node qa/android-startup.cjs --url https://… a deployed copy
     node qa/android-startup.cjs --file          index.html opened as a file:// URL               */
'use strict';
const { chromium, devices } = require('playwright');
const path = require('node:path');
const { ROOT, serveLocal } = require('./serve-local.cjs');
const argv = process.argv.slice(2);
const scenarios = {
  'normal start (Pixel 7)': { expect: 'app' },
  'JavaScript disabled (Android HTML Viewer / WebView default)': { expect: 'notice', ctx: { javaScriptEnabled: false } },
  'localStorage throws SecurityError (content:// opaque origin)': { init: () => {
      Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Access is denied for this document.', 'SecurityError'); } }); } },
  'localStorage quota 0 (private/limited storage)': { init: () => {
      const s = Storage.prototype; s.setItem = function () { throw new DOMException('quota', 'QuotaExceededError'); }; } },
  'Object.hasOwn missing (Chrome/WebView < 93)': { init: () => { delete Object.hasOwn; } },
  'Element.replaceChildren missing (Chrome/WebView < 86)': { init: () => { delete Element.prototype.replaceChildren; delete DocumentFragment.prototype.replaceChildren; delete Document.prototype.replaceChildren; } },
  'document.fonts.load never resolves': { init: () => { if (document.fonts) document.fonts.load = () => new Promise(() => {}); } },
  'navigator.canShare throws': { init: () => { navigator.canShare = () => { throw new Error('x'); }; } },
  'forced runtime error during init': { expect: 'notice', init: () => { Object.defineProperty(window, 'ENMStarter', { set() { throw new Error('forced init failure'); } }); } },
  'HTMLDialogElement missing (old WebView)': { init: () => { delete HTMLDialogElement.prototype.showModal; } },
};
(async () => {
  let server = null, target;
  if (argv.includes('--url')) target = argv[argv.indexOf('--url') + 1];
  else if (argv.includes('--file')) target = 'file://' + path.join(ROOT, 'index.html');
  else ({ server, base: target } = await serveLocal());
  console.log('Android startup checks against', target);
  let failed = 0;
  const b = await chromium.launch();
  for (const [name, sc] of Object.entries(scenarios)) {
    const ctx = await b.newContext({ ...devices['Pixel 7'], ignoreHTTPSErrors: true, ...(sc.ctx || {}) });
    if (sc.init) await ctx.addInitScript(sc.init);
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    await p.goto(target, { waitUntil: 'load' }); await p.waitForTimeout(800);
    const r = await p.evaluate(() => ({
      h1: (document.querySelector('.hero h1')?.innerText || '').replace(/\s+/g, ' ').slice(0, 40),
            chips: document.querySelectorAll('#chips button').length,
      visibleText: document.body.innerText.replace(/\s+/g, ' ').length,
      fallback: (() => { const f = document.querySelector('#bootFail'); return f && getComputedStyle(f).display !== 'none' && getComputedStyle(document.querySelector('main.wrap')).display === 'none' ? f.innerText.replace(/\s+/g,' ').slice(0, 90) : ''; })(),
    })).catch(e => ({ evalError: e.message }));
    const app = r.h1 && r.chips > 0 && !r.fallback, notice = !!r.fallback;
    const ok = (sc.expect || 'app') === 'app' ? app : notice;
    if (!ok) failed++;
    console.log(`${ok ? '✓' : '✗'} ${app ? 'app    ' : notice ? 'notice ' : 'BLANK  '} | ${name}\n       ${JSON.stringify(r)}${errs.length ? '\n       errors: ' + errs.slice(0, 2).join(' | ').slice(0, 220) : ''}`);
    await ctx.close();
  }
  await b.close();
  if (server) server.close();
  console.log(failed ? `${failed} scenario(s) failed` : 'All scenarios start the app or show the notice.');
  process.exit(failed ? 1 : 0);
})();
