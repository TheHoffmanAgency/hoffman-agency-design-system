/* title_check.js — the title line-break check (AGENTS.md Section 2.5 "The break is authored",
 * CHECKLIST.md "Every multi-line heading breaks only at its own <br>", POWERPOINT.md check 17).
 *
 * Every display heading must break only where the markup says (<br>). A heading whose rendered
 * line count exceeds its <br> count + 1 has wrapped on its own: the browser chose the word, the
 * phrase breaks mid-sense, and a PowerPoint export freezes that wrap. Also flags a heading whose
 * widest line fills under 55% of its measure, so it can be sized up (AGENTS.md Section 2.5,
 * "fill the width or size up").
 *
 * Use it one of three ways. The first two need no install and no dependencies:
 *   1. Devtools: open the deck in any browser (Chrome, Safari, Edge, Firefox), paste this whole
 *      file into the console, then run
 *        titleCheck()                    → a table in the console + the rows returned
 *        titleCheck('h1,h2')             → your own selector instead of the default list
 *      Every slide is measured, including the ones the stage is not showing (they are laid out,
 *      only hidden), so one call covers the whole deck.
 *   2. Headless: add <script src="tools/title_check.js" data-auto></script> at the end of the page;
 *      it writes JSON into <pre id="title-check-out"> once fonts settle, so
 *        "Google Chrome" --headless=new --allow-file-access-from-files --virtual-time-budget=8000 \
 *          --dump-dom file:///path/to/deck.html | grep -A1 'id="title-check-out"'
 *      prints the result inside the dumped DOM. Any Chromium works; no Python, no Playwright. On Windows:
 *        "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --allow-file-access-from-files ^
 *          --virtual-time-budget=8000 --dump-dom file:///C:/path/to/deck.html | findstr title-check-out
 *   3. CI: tools/title_check.py runs this same file through Playwright and exits 1 when it fails.
 *      It is the only path that needs an install (pip install -r tools/requirements.txt).
 *
 * Precondition for every path: the system fonts (Poppins incl. ExtraBold, Libre Baskerville Italic)
 * must be installed or loaded on the page that renders. A substitute font wraps differently and
 * hides exactly the failure this looks for. Fallback fonts are reported in the `fonts` field.
 *
 * What it measures: h1, h2, h3, .title, .hero, .line3, .dv-title, .giant, .quote and .stat .n at
 * 40px or larger, and a quote set as a paragraph (italic, or in a blockquote), on every
 * deck-stage > section or section.slide. On a one-pager (.page): the same, from 28px.
 * Numbers are a measurement, not a verdict: a SELF-WRAP is a build failure (fix the <br> or the
 * size); `narrow` is a prompt to size up, not a rule.
 *
 * It also fails when it measured no heading at all, and when the text is Japanese, Korean, Chinese,
 * Thai or Vietnamese but `lang` does not say so: `lang` is what switches on the right fonts
 * (colors_and_type.css, "Other languages"). With `lang` set, those fonts count as brand fonts.
 */
(function () {
  const SLIDES = 'deck-stage > section, section.slide, .page:not(deck-stage .page, .slide .page)';
  const SEL = 'h1,h2,h3,p,.title,.hero,.line3,.dv-title,.giant,.quote,.stat .n';
  const MIN_PX = 40;        // display tier only; body copy wraps by design
  const MIN_PAGE = 28;      // the display tier of a printed one-pager
  const NARROW = 0.55;      // widest line under this share of the measure → "narrow"

  // The languages Poppins cannot draw, the fonts colors_and_type.css sets for each, and the font for a single heading.
  const LANGS = {
    ja: ['Japanese', 'lang="ja"', /M PLUS 2|Noto Sans JP/i, 'var(--font-jp)'], ko: ['Korean', 'lang="ko"', /Noto Sans KR/i, "'Noto Sans KR'"],
    zh: ['Chinese', 'lang="zh-Hant" or lang="zh-Hans"', /Noto Sans (SC|TC)/i, "'Noto Sans TC'"], th: ['Thai', 'lang="th"', /Noto Sans Thai/i, "'Noto Sans Thai'"],
    vi: ['Vietnamese', 'lang="vi"', /Noto Sans/i, "'Noto Sans'"],
  };
  // Which of them a text is mostly written in, or '' (English, German, Indonesian: Poppins draws those).
  function scriptOf(text) {
    const n = (re) => (text.match(re) || []).length;
    const latin = n(/\p{Script=Latin}/gu), kana = n(/[\p{Script=Hiragana}\p{Script=Katakana}]/gu);
    const han = kana + n(/\p{Script=Han}/gu), hangul = n(/\p{Script=Hangul}/gu), thai = n(/\p{Script=Thai}/gu);
    const most = Math.max(han, hangul, thai);
    if (most && most * 2 >= latin) return most === thai ? 'th' : most === hangul ? 'ko' : kana ? 'ja' : 'zh';
    return n(/[đơưĐƠƯ\u1EA0-\u1EF9]/g) > latin * 0.05 ? 'vi' : '';
  }
  const langOf = (el) => { const h = el.closest('[lang]'); return h ? h.lang : ''; };
  const main = (lang) => lang.toLowerCase().split('-')[0];
  // Chinese characters alone can also be Japanese or Korean.
  const langFits = (script, lang) => !script || script === main(lang) || (script === 'zh' && /^(ja|ko)$/.test(main(lang)));
  const langNote = (script, lang) => `${LANGS[script][0]} text, but ${lang ? `lang is "${lang}"` : 'no lang is set'}: write ${LANGS[script][1]} on <html> (for one heading in an English page, on that heading, with font-family:${LANGS[script][3]} at the end of its style)`;
  function textOf(slide) {
    const w = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT); let n, t = '';
    while ((n = w.nextNode())) if (!n.parentElement.closest('.tha-placeholder, .lay-note, script, style')) t += n.textContent + ' ';
    return t;
  }

  function measure(sel) {
    sel = sel || SEL;
    const out = []; const fallback = new Set(); const notes = new Set();
    const slides = [...document.querySelectorAll(SLIDES)];
    const seen = new Set();
    slides.forEach((s, i) => {
      if (seen.has(s)) return; seen.add(s);
      const r = s.getBoundingClientRect(); const sc = r.width / s.offsetWidth || 1;
      s.querySelectorAll(sel).forEach((el) => {
        const brs = el.querySelectorAll('br').length;
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let n; const tops = []; let maxRight = 0, minLeft = 1e9;
        while ((n = walker.nextNode())) {
          if (!n.textContent.trim()) continue;
          const rg = document.createRange(); rg.selectNodeContents(n);
          for (const q of rg.getClientRects()) {
            if (q.width < 1) continue;
            const m = (q.top + q.bottom) / 2;
            if (!tops.some((t) => Math.abs(t - m) < 6 * sc)) tops.push(m);
            maxRight = Math.max(maxRight, q.right); minLeft = Math.min(minLeft, q.left);
          }
        }
        const cs = getComputedStyle(el); const box = el.getBoundingClientRect();
        const fs = parseFloat(cs.fontSize);                       // computed styles are untransformed
        if (fs < (s.matches('.page') ? MIN_PAGE : MIN_PX) || tops.length === 0) return;
        if (el.matches('p:not(.title,.hero,.line3,.dv-title,.giant,.quote)') && cs.fontStyle !== 'italic' && !el.closest('blockquote')) return;  // body copy
        const measureW = Math.min(box.width / sc, parseFloat(cs.maxWidth) || 1e9);  // rects carry the stage scale, max-width does not
        const row = {
          slide: i + 1,
          label: s.getAttribute('data-label') || s.getAttribute('data-screen-label') || s.id || '',
          tag: el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''),
          px: Math.round(fs), brs, lines: tops.length,
          widest: Math.round((maxRight - minLeft) / sc), measure: Math.round(measureW),
          fonts: cs.fontFamily.split(',')[0].replace(/["']/g, '').trim(),
          text: el.textContent.replace(/\s+/g, ' ').trim().slice(0, 60),
        };
        row.flag = row.lines > row.brs + 1 ? 'SELF-WRAP' : (row.lines >= 2 && row.widest < NARROW * row.measure ? 'narrow' : '');
        out.push(row);
        const lang = langOf(el), script = scriptOf(el.textContent), own = LANGS[main(lang)];
        if (!/poppins|baskerville/i.test(row.fonts) && !(own && own[2].test(row.fonts))) fallback.add(row.fonts);
        if (script === 'vi') return;                              // judged on the whole page below: one name is not a language
        if (!langFits(script, lang)) notes.add(langNote(script, lang));
        else if (script && !own[2].test(cs.fontFamily)) fallback.add(`${row.fonts}, with no ${own[0]} font behind it`);
      });
    });
    const wrapped = out.filter((r) => r.flag === 'SELF-WRAP').length;
    const script = scriptOf(slides.map(textOf).join(' ')), lang = document.documentElement.lang;
    if (!langFits(script, lang)) notes.add(langNote(script, lang));
    if (!out.length) notes.add(`NO HEADING MEASURED: found ${slides.length} slides or pages (deck-stage > section, section.slide, .page) and no display heading on them`);
    if (fallback.size) notes.add(`FALLBACK FONTS IN USE: ${[...fallback].join(', ')} — install or load the brand fonts (Poppins, Libre Baskerville Italic, or the page language's font in colors_and_type.css) and re-run`);
    return { rows: out, wrapped, fallbackFonts: [...fallback], notes: [...notes], ok: wrapped === 0 && notes.size === 0 };
  }

  function titleCheck(sel) {
    const res = measure(sel);
    if (typeof console.table === 'function') console.table(res.rows.map(({ slide, label, tag, px, lines, brs, widest, measure, flag, text }) => ({ slide, label, tag, px, lines, brs, widest, measure, flag, text })));
    console.log(`headings measured: ${res.rows.length}  ·  wrapped on their own: ${res.wrapped}`);
    res.notes.forEach((n) => console.log(n));
    console.log(res.ok ? 'title check: PASS' : 'title check: FAIL');
    return res;
  }
  window.titleCheck = titleCheck;
  window.__titleCheckMeasure = measure;

  const me = document.currentScript;
  if (me && me.hasAttribute('data-auto')) {
    const run = () => {
      const res = measure(me.getAttribute('data-selector'));
      const pre = document.getElementById('title-check-out') || document.body.appendChild(Object.assign(document.createElement('pre'), { id: 'title-check-out' }));
      pre.textContent = JSON.stringify(res);
    };
    const go = () => (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(run, 1500));
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
  }
})();
