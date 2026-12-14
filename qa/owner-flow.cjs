#!/usr/bin/env node
/* The 2027 owner workflow on an emulated Android phone: templates gallery, Citrus, Spanish, typed-in
   service, a campaign with a confirmed date, headline/palette/font edits that survive a reload,
   Messages and Week 1 with Copy, the ZIP (CRCs, textos.txt, PNG sizes), single image saves, photo
   and before/after, the everyday campaign's three goals, English, the ENM Studio link and the
   two-tap clear. Needs python3 to read the ZIPs.

     node qa/owner-flow.cjs                          local index.html, Pixel 7, Galaxy S24, Galaxy S9+
     node qa/owner-flow.cjs --url https://…          a deployed copy
   Writes qa/owner-flow/results*.json and exits 1 if anything fails. */
'use strict';
const { chromium, devices } = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
const { serveLocal } = require('./serve-local.cjs');
const FIX = path.join(__dirname, 'fixtures');
const argv = process.argv.slice(2);
const remote = argv.includes('--url') ? argv[argv.indexOf('--url') + 1].replace(/\/+$/, '') : null;
const results = [];
async function flow(base, deviceName) {
const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'nc-owner-flow-'));
const check = (n, pass, info = '') => { results.push({ device: deviceName, n, pass: !!pass, info }); console.log(`${pass ? '✓' : '✗'} [${deviceName}] ${n}${pass || !info ? '' : '  (' + info + ')'}`); };
const pngDims = f => { const b = fs.readFileSync(f); return b.subarray(0, 8).toString('hex') === '89504e470d0a1a0a' ? [b.readUInt32BE(16), b.readUInt32BE(20)] : null; };
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices[deviceName], ignoreHTTPSErrors: true, acceptDownloads: true });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: base }).catch(() => {});
  const page = await ctx.newPage(); const errors = [], external = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => { const u = r.url(); if (!u.startsWith(base) && !/^(data|blob):/.test(u)) external.push(u); });
  const settle = () => page.evaluate(() => window.ENMStarter.fontsReady).then(() => page.waitForTimeout(700));
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('enm-starter-v1') || 'null'));
  const tap = sel => page.locator(sel).first().click();
  const download = async sel => { const [d] = await Promise.all([page.waitForEvent('download'), tap(sel)]); const f = path.join(outDir, d.suggestedFilename()); await d.saveAs(f); return f; };
  const blank = id => page.evaluate(id => { const c = document.querySelector(id), x = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let first = x[0], diff = 0; for (let i = 0; i < x.length; i += 4 * 97) if (Math.abs(x[i] - first) > 8) diff++; return diff < 20; }, id);

  await page.goto(base + '/'); await settle();
  check('Startup: app visible, fallback hidden, text filled', await page.evaluate(() => getComputedStyle(document.querySelector('#bootFail')).display === 'none' && document.querySelector('.hero h1').innerText.length > 10 && window.__ncReady === true));

  // 1. Explore templates, pick Citrus, switch to ES, fictional business, Otro servicio
  await tap('#examples'); check('Templates gallery opens', await page.evaluate(() => document.querySelector('#gallery').open));
  await tap('#gallery [data-sample="5"]');
  check('Citrus picked from gallery', await page.evaluate(() => !document.querySelector('#gallery').open));
  await tap('[data-lang="es"]');
  check('Spanish UI', await page.evaluate(() => document.documentElement.lang === 'es-MX' && /Su negocio|su negocio/i.test(document.querySelector('.hero h1').innerText + document.body.innerText)), await page.evaluate(() => document.querySelector('.hero h1').innerText));
  await page.fill('#f_name', 'Estudio Naranjo');
  await tap('[data-svc="other"]'); await page.fill('#f_other', 'Estudio de pilates');
  await page.fill('#f_area', 'Pasadena'); await page.fill('#f_phone', '6265550199');
  // 2. Campaign + create kit
  await page.selectOption('#startCampaign', 'wellness');
  await tap('#b_go'); await settle();
  check('Kit screen opens with campaign', await page.evaluate(() => !document.querySelector('#kit').hidden && document.querySelector('#campaign').value === 'wellness'));
  check('Post and story drawn', !(await blank('#c_post')) && !(await blank('#c_story')));
  // 3. Confirmed date, headline edit, palette, font, reload
  await page.fill('#fact', 'Clases desde el 6 de enero');
  await page.fill('#f_head', 'Pilates desde el 6 de enero');
  await tap('#sw [data-pal="2"]'); await page.selectOption('#type', 'classic'); await settle();
  await page.reload(); await settle();
  const s1 = await saved();
  check('Reload keeps ES, campaign, fact, headline, palette, font, Citrus', s1 && s1.lang === 'es' && s1.campaign === 'wellness' && s1.facts.wellness === 'Clases desde el 6 de enero' && s1.headline === 'Pilates desde el 6 de enero' && s1.pal === 2 && s1.type === 'classic' && s1.tpl === 5 && s1.screen === 'kit', JSON.stringify(s1 && { lang: s1.lang, c: s1.campaign, tpl: s1.tpl, pal: s1.pal, type: s1.type }));
  check('Restored form fields after reload', await page.evaluate(() => document.querySelector('#fact').value === 'Clases desde el 6 de enero' && document.querySelector('#f_head').value === 'Pilates desde el 6 de enero' && document.querySelector('#type').value === 'classic'));
  check('Caption carries the confirmed date', await page.evaluate(() => /6 de enero/.test(document.querySelector('#caption').innerText)));
  // 4. Messages + Week 1, copy, ZIP
  await tap('[data-tab="m"]');
  check('Mensajes filled (incl. date)', await page.evaluate(() => document.querySelector('#out_m').innerText.length > 200 && /6 de enero/.test(document.querySelector('#p_m').innerText)));
  await tap('#p_m [data-copy]'); await page.waitForTimeout(300);
  const clip = await page.evaluate(() => navigator.clipboard.readText()).catch(e => 'ERR ' + e.message);
  check('Copy puts message text on clipboard', clip.length > 40 && !/^ERR/.test(clip), clip.slice(0, 60));
  await tap('[data-tab="w"]');
  check('Semana 1 filled', await page.evaluate(() => document.querySelector('#out_w').innerText.length > 300));
  const zipFile = await download('#bundle');
  const zipCheck = JSON.parse(execFileSync('python3', ['-I', '-c', `
import zipfile,json,struct,sys
z=zipfile.ZipFile(sys.argv[1]); bad=z.testzip(); out={'bad':bad,'files':{}}
for i in z.infolist():
    b=z.read(i); out['files'][i.filename]=(list(struct.unpack('>II',b[16:24])) if b[:8]==b'\\x89PNG\\r\\n\\x1a\\n' else b.decode('utf-8')[:4000])
print(json.dumps(out))`, zipFile]).toString());
  const names = Object.keys(zipCheck.files);
  const post = names.find(n => /post-citrus\.png$/.test(n)), story = names.find(n => /story-citrus\.png$/.test(n));
  check('ZIP: CRCs valid, textos.txt + post + story', zipCheck.bad === null && names.includes('textos.txt') && post && story, names.join(','));
  check('ZIP: PNG sizes 1080×1350 and 1080×1920', post && String(zipCheck.files[post]) === '1080,1350' && String(zipCheck.files[story]) === '1080,1920');
  check('ZIP: textos.txt is UTF-8 with name and date', /Estudio Naranjo/.test(zipCheck.files['textos.txt']) && /6 de enero/.test(zipCheck.files['textos.txt']));
  // single images
  await tap('[data-tab="g"]');
  const pf = await download('[data-save="post"]'), sf = await download('[data-save="story"]');
  check('Save image: post 1080×1350, story 1080×1920', String(pngDims(pf)) === '1080,1350' && String(pngDims(sf)) === '1080,1920', `${pngDims(pf)} ${pngDims(sf)}`);
  // photo upload + before/after + photo ZIP
  await page.evaluate(() => { document.querySelector('#photoTools').open = true; });
  await page.setInputFiles('#f_photo', path.join(FIX, 'photo-spa.jpg')); await page.waitForTimeout(800);
  await page.setInputFiles('#f_before', path.join(FIX, 'photo-interior.jpg')); await page.setInputFiles('#f_after', path.join(FIX, 'photo-dusk.jpg')); await page.waitForTimeout(1200);
  const zip2 = await download('#bundle');
  const names2 = JSON.parse(execFileSync('python3', ['-I', '-c', 'import zipfile,json,sys;z=zipfile.ZipFile(sys.argv[1]);assert z.testzip() is None;print(json.dumps(z.namelist()))', zip2]).toString());
  check('Photo + before/after ZIP includes before-after.png', names2.some(n => /before-after\.png$/.test(n)) && names2.length === 4, names2.join(','));
  // logo upload (setup) persists
  // 5. Everyday campaign -> three weekly goals
  await page.selectOption('#campaign', ''); await page.waitForTimeout(300);
  const goals = await page.evaluate(() => [...document.querySelectorAll('#goals [data-goal]')].map(b => b.dataset.goal));
  check('De uso diario shows 3 weekly goals', goals.length === 3 && await page.evaluate(() => !document.querySelector('.goal').hidden), goals.join(','));
  const weeks = [];
  for (const g of goals) { await tap(`#goals [data-goal="${g}"]`); await page.waitForTimeout(250); await tap('[data-tab="w"]'); weeks.push(await page.evaluate(() => document.querySelector('#out_w').innerText)); await tap('[data-tab="g"]'); }
  check('Each goal gives its own Week 1', new Set(weeks).size === 3 && weeks.every(w => w.length > 300));
  // English
  await tap('[data-lang="en"]'); await page.waitForTimeout(300);
  check('Switch back to English', await page.evaluate(() => document.documentElement.lang === 'en' && /Graphics/.test(document.querySelector('[data-tab="g"]').innerText)));
  // ENM Studio contact
  check('ENM Studio mailto link present and labelled', await page.evaluate(() => { const a = document.querySelector('#contact'); return a.getAttribute('href') === 'mailto:matasergio741@gmail.com?subject=ENM%20Studio' && /ENM Studio/.test(a.textContent); }));
  // Clear (two taps)
  await tap('#b_clear'); check('First tap only arms clear', !!(await saved()));
  await tap('#b_clear'); await page.waitForTimeout(400);
  const after = await page.evaluate(() => ({ rec: JSON.parse(localStorage.getItem('enm-starter-v1') || 'null'), img: localStorage.getItem('enm-starter-v1-img') }));
  check('Second tap clears saved data (no name, facts, headline or image left)', after.img === null && (!after.rec || (!after.rec.name && !after.rec.headline && !after.rec.phone && !Object.keys(after.rec.facts || {}).length)), JSON.stringify(after.rec).slice(0, 200));
  await page.reload(); await settle();
  check('After clear + reload: empty setup', await page.evaluate(() => !document.querySelector('#setup').hidden && document.querySelector('#f_name').value === ''));
  check('No page errors, no outside requests', !errors.length && !external.length, errors.concat(external).join(' | '));
  await browser.close();
  fs.rmSync(outDir, { recursive: true, force: true });
}
(async () => {
  const local = remote ? null : await serveLocal();
  const base = remote || local.base;
  for (const d of ['Pixel 7', 'Galaxy S24', 'Galaxy S9+']) await flow(base, d);
  if (local) local.server.close();
  const pass = results.filter(r => r.pass).length;
  console.log(`${pass}/${results.length} owner-flow checks passed`);
  const out = path.join(__dirname, 'owner-flow'); fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, remote ? 'results-deployed.json' : 'results.json'), JSON.stringify({ url: remote, chromium: (await chromium.launch().then(async b => { const v = b.version(); await b.close(); return v; })), pass, total: results.length, results }, null, 1));
  process.exit(pass === results.length ? 0 : 1);
})().catch(e => { console.error('FATAL', e); process.exit(2); });
