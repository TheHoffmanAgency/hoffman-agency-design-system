#!/usr/bin/env node
/* The checks that keep this public repository safe and working.
 *
 *   node tools/check_repo.js     says what is wrong and what to do; under a minute
 *
 * Run it before every push. GitHub runs it again after every push (.github/workflows/check.yml).
 * Needs Node and git, nothing to install. The pages are only opened where Playwright is installed.
 * It prints file names, never what is in a file.
 */
const fs = require('fs');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const ON_GITHUB = process.env.GITHUB_ACTIONS === 'true';
const LIVE = 'https://thehoffmanagency.github.io/hoffman-agency-design-system/';
const RAW = 'https://raw.githubusercontent.com/TheHoffmanAgency/hoffman-agency-design-system/main/';

const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const git = (...args) => execFileSync('git', args, { cwd: ROOT, maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'pipe'] }).toString();
const list = (...args) => [...new Set(git(...args).split('\0').filter(Boolean))];

const problems = new Set();
const fail = (kind, what, fix) => problems.add(JSON.stringify([kind, what, fix]));

function report(note) {
  if (note) console.log(note);
  for (const p of problems) {
    const [kind, what, fix] = JSON.parse(p).map(s => s.replace(/[\r\n]+/g, ' '));
    console.log(ON_GITHUB ? `::error title=${kind}::${what}. ${fix}` : `\n${kind}: ${what}.\n  ${fix}`);
  }
  console.log(problems.size ? `\n${problems.size} problem(s) to fix.` : `All checks pass: ${files.length} files.`);
  process.exit(problems.size ? 1 : 0);
}
process.on('uncaughtException', e => {  /* a main file is missing or unreadable: still report what was found before it */
  fail('Check', `the check stopped early (${e.message})`, 'A file it needs is missing or damaged. Put it back or undo the last change, then run the check again.');
  report();
});

const ADDED = ['-m', '-z', '--format=', '--name-only', '--no-renames', '--diff-filter=A'];  /* -m: a merge can add files too */
let tracked, files, history, pushed;
try {
  tracked = list('ls-files', '-z');
  files = list('ls-files', '-z', '--cached', '--others', '--exclude-standard').filter(f => fs.existsSync(path.join(ROOT, f)));
  history = list('log', '--branches', '--remotes', '--tags', 'HEAD', ...ADDED);  /* every branch and tag: all of them are public once pushed */
} catch {
  console.log('This check needs git, and a clone of the repository. A ZIP download does not say which files would be published.');
  process.exit(1);
}

/* 1. Private material. The same list is in .gitignore, but a forced file or an upload on github.com gets past that. */
const TEMPLATES = ['templates/powerpoint/Hoffman.pptx', 'templates/powerpoint/Hoffman.potx'];
const PRIVATE = /(^|\/)references?(\/|$)|(^|\/)\.env\.[^/]*$|\.(do[ct]\w*|xls\w*|ppt\w*|pot\w?|pps\w?|od[pst]|rtf|key|numbers|pages|pdf|csv|tsv|zip|7z|rar|tar|t?gz|msg|eml|mbox|pst|one|vsdx?|env|pem|p12|pfx|kdbx)$/i;
const isPrivate = f => PRIVATE.test(f) && !TEMPLATES.includes(f);
const isPublic = f => ON_GITHUB || (pushed ||= new Set(list('log', '--remotes', '--tags', ...ADDED))).has(f);

const ALREADY_PUBLIC = 'It is ALREADY PUBLIC. Deleting it is not enough: it must also be removed from the history. Tell the maintainer today, and follow "If a private file got out" in CONTRIBUTING.md.';
for (const f of new Set([...tracked, ...files].filter(isPrivate))) {
  const what = /(^|\/)references?(\/|$)/i.test(f) ? `${f} is in the private references folder` : `${f} is a private kind of file (office, PDF, CSV, ZIP, email or password file)`;
  if (!tracked.includes(f)) fail('Private file', what, 'It would be published with the next commit. Move it out of this folder.');
  else if (isPublic(f)) fail('Private file', what, ALREADY_PUBLIC);
  else fail('Private file', what, `Do not push. Run: git rm --cached "${f}". If it is in a commit already, that commit must be undone too, or the push still publishes it.`);
}
for (const f of history.filter(f => isPrivate(f) && !tracked.includes(f))) {
  if (isPublic(f)) fail('Private file', `${f} is not in the folder now, but an earlier commit, another branch or a tag still holds it, and anyone can open it there`, ALREADY_PUBLIC);
  else fail('Private file', `${f} is not in the folder now, but an earlier commit or another branch still holds it`, 'Do not push. Undo that commit first, or the push publishes the file.');
}

/* 2. Links, live addresses and assets. Names must match in capitals too: the live site minds them, Windows and Mac do not. */
const known = new Set(files);
files.forEach(f => { while ((f = path.posix.dirname(f)) !== '.') known.add(f); });
const basenames = new Set(files.map(f => path.posix.basename(f)));
const lowercase = new Map([...known].map(f => [f.toLowerCase(), f]));
const plain = u => { try { return decodeURIComponent(u); } catch { return u; } };
const TYPE = '(?:md|html|css|jsx?|json|py|jpe?g|png|svg|gif|ttf|woff2?|potx|pptx)';
const LINK = /\b(?:src|href)=["']([^"'{}$<>\n]+)["']|url\(\s*["']?([\w./ %-]+\.\w+)["']?\s*\)|\]\((?:<([^>]+)>|((?:\([^()\s]*\)|[^()\s])+))\)/g;
const ONLINE = /https?:\/\/(?:[\w-]+\.github\.io|raw\.githubusercontent\.com|github\.com)\/[\w./%()-]*/gi;
const STARTS = [LIVE, RAW, ...['blob', 'tree', 'raw'].map(kind => `https://github.com/TheHoffmanAgency/hoffman-agency-design-system/${kind}/main/`)].map(s => s.toLowerCase());
const QUOTED = new RegExp(`["'\`(]((?:\\.{1,2}/|assets/|templates/|slides/|ui_kits/|fonts/|vendor/|preview/)[\\w./ %()-]*\\.${TYPE})["'\`)]`, 'g');
const IN_BACKTICKS = new RegExp(`\`(?:node |python3 )?([\\w.-]+(?:/[\\w. ()-]+)*/[\\w. ()-]+\\.${TYPE}|[\\w.-]+\\.${TYPE})\``, 'g');

for (const f of files) {
  if (f !== '.nojekyll' && !fs.statSync(path.join(ROOT, f)).size) fail('File', `${f} is empty`, 'Put the file back.');
  if (!/\.(html|css|md|jsx?|json|py|yml)$/.test(f)) continue;
  const text = read(f), md = f.endsWith('.md'), here = path.posix.dirname(f);
  if (/^(<{7}|>{7}) /m.test(text)) fail('Merge', `${f} still holds two versions of a passage`, 'Keep one of them, and delete the lines that start with <<<<<<<, ======= or >>>>>>>.');
  if (/\.(json|py|yml)$|^(vendor|tools)\/|^CHANGELOG|^Hoffman Brand Tour\.html$|^_ds_bundle\.js$/.test(f)) continue;
  const look = (name, ...places) => {
    const paths = places.map(p => path.posix.join(p, plain(name)).replace(/\/$/, ''));
    if (paths.some(p => p === '.' || known.has(p))) return;
    const near = paths.map(p => lowercase.get(p.toLowerCase())).find(Boolean);
    if (near) fail('Link', `${f} names ${name}, but the file is ${near}`, 'Write the name with the same capitals as the file.');
    else fail('Link', `${f} names ${name}, which does not exist`, 'Put the file back, or correct the name.');
  };
  const prose = md ? text.replace(/```[\s\S]*?```/g, '') : text;
  if (!f.endsWith('.js')) for (const m of (md ? prose.replace(/`[^`\n]*`/g, '') : prose).matchAll(LINK)) {
    const u = (m[1] || m[2] || m[3] || m[4]).trim().split(/[?#]/)[0];
    if (u && !/^(\w+:|\/\/)/.test(u)) look(u, here);
  }
  for (const m of text.matchAll(ONLINE)) {
    const url = m[0].replace(/[.)]+$/, ''), start = STARTS.find(s => `${url}/`.toLowerCase().startsWith(s));
    if (start) look(url.slice(start.length), '.');
    else if (/hoffman/i.test(url) && !/^https?:\/\/github\.com/i.test(url)) fail('Address', `${f} names ${url}, which is not this repository's address`, `Start it with ${LIVE} (pages, styles, pictures) or ${RAW} (documents).`);
  }
  for (const m of text.matchAll(QUOTED)) look(m[1], '.', here);
  if (md) for (const [, name] of prose.matchAll(IN_BACKTICKS)) {
    if (name.includes('/')) look(name, '.', here);
    else if ((/^[A-Z_-]+\.md$/.test(name) || f.startsWith('assets/')) && !basenames.has(name)) look(name, here);  /* other bare names are examples */
  }
}

/* 3. One version number */
const version = JSON.parse(read('package.json')).version;
const inReadme = (read('README.md').match(/\*\*Version ([\d.]+)\*\*/) || [])[1] || 'nothing';
const inChangelog = (read('CHANGELOG.md').match(/^## \d.*→ v([\d.]+)\)/m) || [])[1] || 'nothing';
if (version !== inReadme || version !== inChangelog) {
  fail('Version', `package.json says ${version}, README.md says ${inReadme}, the newest CHANGELOG.md entry says ${inChangelog}`, 'Write the same number in all three.');
}

/* 4. Generated code and copies match their sources, and the stylesheet every page shares is whole */
const bundle = spawnSync(process.execPath, [path.join(ROOT, 'tools/sync_bundle.js'), '--check'], { cwd: ROOT, encoding: 'utf8' });
if (bundle.status !== 0) {
  const [error] = bundle.stderr.match(/^\w*Error: .*/m) || [];
  fail('Bundle', error ? `_ds_bundle.js cannot be rebuilt (${error})` : '_ds_bundle.js is older than its sources', `${error ? 'Correct that file, then run' : 'Run'}: node tools/sync_bundle.js, and commit _ds_bundle.js with the change.`);
}
for (const copy of ['templates/deck/deck-stage.js', 'templates/social-tile/deck-stage.js']) {
  if (read(copy).trim() !== read('slides/deck-stage.js').trim()) fail('Copy', `${copy} differs from slides/deck-stage.js`, 'Copy the newer one over the other two.');
}

const rules = read('colors_and_type.css').replace(/\/\*[\s\S]*?\*\//g, '');
if (rules.includes('/*') || rules.split('{').length !== rules.split('}').length) {
  fail('Stylesheet', 'colors_and_type.css has a comment or a curly bracket that is not closed', 'Browsers ignore what comes after it, on every page. Undo the last change to it, or close it.');
}

/* 5. Counts written in the documents. A number close to a real total is an old total; one further off counts something else. */
const layouts = (read('templates/deck/Deck.dc.html').match(/@layout code="/g) || []).length;
const contracts = JSON.parse(read('templates/powerpoint/layout-manifest.json')).layouts.length;
const inPowerPoint = JSON.parse(read('templates/powerpoint/potx-index.json')).layouts.length;
const photos = files.filter(f => /^assets\/photography\/.*\.jpg$/.test(f)).length;
const TENS = { thirty: 30, forty: 40, fifty: 50, sixty: 60 };
const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const digits = s => s.replace(/\b(thirty|forty|fifty|sixty)(?:-(one|two|three|four|five|six|seven|eight|nine))?\b/gi, (_, t, o) => TENS[t.toLowerCase()] + ONES.indexOf((o || '').toLowerCase()));
if (contracts !== layouts) fail('Count', `templates/powerpoint/layout-manifest.json has ${contracts} layouts, the deck has ${layouts}`, 'Add or remove the contract, so that every deck layout has one.');
for (const f of files) {
  if (!/\.(md|html)$|^assets\/readme\/.*\.svg$|layout-manifest\.json$/.test(f) || /^CHANGELOG|^vendor\/|^Hoffman Brand Tour\.html$/.test(f)) continue;
  const text = digits(read(f));
  const compare = (pattern, totals, where) => {
    for (const [said, n] of text.matchAll(pattern)) {
      if (!totals.includes(+n) && totals.some(t => Math.abs(t - n) <= 5)) fail('Count', `${f} says "${said}", but ${where}`, 'Correct the number in the document.');
    }
  };
  compare(/\b(\d\d)[- ](?:slide )?layouts?\b/g, [layouts, inPowerPoint], `the deck has ${layouts} and the PowerPoint template ${inPowerPoint}`);
  compare(/\b(\d\d)[- ](?:house )?photo\w*/g, [photos], `assets/photography has ${photos}`);
}

/* 6. The pages people start from: a language, the live address, and they open without errors */
const START = files.filter(f => /^index\.html$|^templates\/[^/]+\/[^/]+\.dc\.html$|^ui_kits\/[^/]+\/index\.html$|^slides\/Hoffman Brand Guidelines\.html$|^Hoffman Brand Tour\.html$/.test(f));
const BUILT = { 'templates/deck/Deck.dc.html': '[data-deck-active]', 'templates/social-tile/SocialTile.dc.html': '[data-deck-active]', 'slides/Hoffman Brand Guidelines.html': '[data-deck-active]',
  'ui_kits/website/index.html': 'footer', 'ui_kits/app/index.html': 'button', 'index.html': 'h1' };  /* only there once the page has built itself */
const MIME = { html: 'text/html', js: 'text/javascript', jsx: 'text/plain', css: 'text/css', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', json: 'application/json', ttf: 'font/ttf' };

for (const page of START) {
  if (!/\slang=["']?[a-z]/i.test((read(page).match(/<html[^>]*>/i) || [''])[0])) fail('Language', `${page} does not say its language`, 'Write <html lang="en"> at the top, or the language of the page.');
  /* Saved on its own, a start page loads from its folder on the live site. The tour has a standalone file instead. */
  const base = `base.href = '${LIVE}${path.posix.dirname(page)}/'`;
  if (/^(templates|ui_kits)\//.test(page) && !page.startsWith('templates/brand-tour/') && !read(page).includes(base)) fail('Address', `${page} does not name its own folder on the live site, so it opens blank or broken when it is saved on its own`, `Put this back in its <head>: ${base};`);
}

async function openPages() {
  let browser;
  try { browser = await require('playwright').chromium.launch(); } catch {
    if (ON_GITHUB) return void fail('Pages', 'the pages were not opened, because the browser did not install', 'This is not a fault in the files. Open the run on GitHub and press "Re-run jobs".');
    return 'The pages were not opened, because Playwright is not installed here. GitHub opens them after the push.';
  }
  await Promise.all(START.map(async page => {
    const fix = 'Undo the last change, or have it repaired.';
    const tab = await browser.newPage({ viewport: { width: 1920, height: 1080 }, reducedMotion: 'reduce' });
    const scriptError = text => fail('Page', `${page} has a script error: ${text.replace(/^\w*Error: /, '').split(/\n\s*at /)[0].slice(0, 160)}`, fix);
    tab.on('pageerror', e => scriptError(String(e.message || e)));
    tab.on('console', m => { if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) scriptError(m.text()); });  /* the templates report their errors only there */
    await tab.route('**/*', route => {  /* this copy stands in for the live site; nothing else is asked for */
      const url = route.request().url();
      if (!url.startsWith(LIVE)) return /^(data|blob):/.test(url) ? route.continue() : route.abort();
      const file = plain(url.slice(LIVE.length).split(/[?#]/)[0]);
      if (known.has(file) && fs.statSync(path.join(ROOT, file)).isFile()) return route.fulfill({ body: fs.readFileSync(path.join(ROOT, file)), contentType: MIME[file.split('.').pop()] || 'application/octet-stream' });
      /* {{ }} is a template's blank before it is filled; an animated emoji that is not kept here loads from its source */
      if (!/\{\{|^assets\/emoji\/animated\//.test(file)) fail('Page', `${page} asks for ${file}, which does not exist`, 'Put the file back, or correct the name.');
      return route.fulfill({ status: 404, body: '' });
    });
    try {
      await tab.goto(LIVE + encodeURI(page), { timeout: 30000 });
      await tab.waitForSelector(BUILT[page] || '.sc-host', { state: 'attached', timeout: 30000 });
      await tab.waitForTimeout(500);
      if (!await tab.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--tha-navy'))) fail('Page', `${page} opens without the brand colours`, 'colors_and_type.css is damaged. Undo the last change to it.');
      if (page.startsWith('ui_kits/')) {  /* the templates use no components */
        const broken = await tab.evaluate(() => ((window.HoffmanAgencyDesignSystem_d10f7f || {}).__errors || []).map(e => `${e.path}: ${e.error}`));
        broken.forEach(e => fail('Page', `${page} could not load a component, ${e.slice(0, 160)}`, fix));
      }
    } catch { fail('Page', `${page} did not finish loading`, fix); }
  }));
  await browser.close();
  return `${START.length} pages opened.`;
}

openPages().then(report);
