/* @ds-bundle: {"format":3,"namespace":"HoffmanAgencyDesignSystem_d10f7f","components":[{"name":"Button","sourcePath":"ui_kits/website/Button.jsx"},{"name":"CTABand","sourcePath":"ui_kits/website/CTABand.jsx"},{"name":"CaseStudyGrid","sourcePath":"ui_kits/website/CaseStudyGrid.jsx"},{"name":"Circle","sourcePath":"ui_kits/website/Circle.jsx"},{"name":"Em","sourcePath":"ui_kits/website/Em.jsx"},{"name":"Eyebrow","sourcePath":"ui_kits/website/Eyebrow.jsx"},{"name":"Footer","sourcePath":"ui_kits/website/Footer.jsx"},{"name":"Hero","sourcePath":"ui_kits/website/Hero.jsx"},{"name":"Nav","sourcePath":"ui_kits/website/Nav.jsx"},{"name":"PaletteStrip","sourcePath":"ui_kits/website/PaletteStrip.jsx"},{"name":"QuoteBlock","sourcePath":"ui_kits/website/QuoteBlock.jsx"},{"name":"StorylineDivider","sourcePath":"ui_kits/website/QuoteBlock.jsx"},{"name":"Scribble","sourcePath":"ui_kits/website/Scribble.jsx"},{"name":"Services","sourcePath":"ui_kits/website/Services.jsx"},{"name":"StatsStrip","sourcePath":"ui_kits/website/StatsStrip.jsx"},{"name":"AppButton","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"TextField","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"TextareaField","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"SelectField","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"DateField","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"FileField","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"SliderField","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Checkbox","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"RadioGroup","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Toggle","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Tabs","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Breadcrumbs","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Pagination","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Sidebar","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"MobileMenu","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"AlertBanner","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Toast","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Modal","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Tooltip","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Popover","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"DataTable","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"DataList","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Avatar","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Badge","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Divider","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Accordion","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Drawer","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Menu","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"ProgressBar","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Spinner","sourcePath":"ui_kits/app/AppUI.jsx"},{"name":"Skeleton","sourcePath":"ui_kits/app/AppUI.jsx"}],"sourceHashes":{"assets/emoji/fluent-emoji.js":"e93b51fce241","slides/deck-stage.js":"5e65f78ba7d6","slides/image-slot.js":"5ade9426e255","ui_kits/website/Button.jsx":"d0e05ad73963","ui_kits/website/CTABand.jsx":"37d094cd2b12","ui_kits/website/CaseStudyGrid.jsx":"0610c724c175","ui_kits/website/Circle.jsx":"cf46c2d44771","ui_kits/website/Em.jsx":"a798a33ed17f","ui_kits/website/Eyebrow.jsx":"8a151c0a2a9e","ui_kits/website/Footer.jsx":"5ed309cdd46f","ui_kits/website/Hero.jsx":"050345df977c","ui_kits/website/Nav.jsx":"34a2c34132da","ui_kits/website/PaletteStrip.jsx":"40d65da498ff","ui_kits/website/QuoteBlock.jsx":"b5af429814eb","ui_kits/website/Scribble.jsx":"e9ea6673e5d5","ui_kits/website/Services.jsx":"09503389d06e","ui_kits/website/StatsStrip.jsx":"26c5fc7c4cb6","ui_kits/app/AppUI.jsx":"eaa67466086c"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.HoffmanAgencyDesignSystem_d10f7f = window.HoffmanAgencyDesignSystem_d10f7f || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// assets/emoji/fluent-emoji.js
try { (() => {
/* ==========================================================================
   The Hoffman Agency — Fluent Emoji injector
   --------------------------------------------------------------------------
   A drop-in <fluent-emoji> custom element that renders Microsoft Fluent
   Emoji (static + animated) for visual storytelling in decks.

   Sources (open-source, MIT):
     • Static  — github.com/microsoft/fluentui-emoji  (Color / Flat / 3D / High-Contrast)
     • Animated — github.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis (APNG)
   Pulled from jsDelivr by default; resolves a LOCAL copy first when this
   script's tag carries  data-base="<folder>"  and the file exists there
   (so the curated set works offline / behind a firewall). Missing locals or
   a bad animated path fall back to the CDN colour SVG automatically.

   Usage (markup):
     <fluent-emoji name="rocket"></fluent-emoji>            inline, rides the text baseline
     <fluent-emoji name="rocket" variant="animated"></fluent-emoji>
     <fluent-emoji name="chart increasing" size="120"></fluent-emoji>   big, as a graphic
     <fluent-emoji>🚀</fluent-emoji>                         resolve by glyph
   Attributes: name · variant(color|flat|3d|animated, default color) ·
               size(px or any CSS length, default 1em) · label(aria, optional).

   API:  window.FluentEmoji = { map, resolve, url(name,variant), names() }
   ========================================================================== */
(function () {
  // CDN refs are PINNED to specific commits for reproducibility — @main / @master
  // move under you, which can silently change or break rendering. The locally
  // vendored curated set in this folder was pulled from these exact commits, so
  // local (offline) and CDN (fallback) always agree. To refresh: bump both SHAs
  // and re-pull the curated files.
  var CDN_STATIC = 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@62ecdc0d7ca5c6df32148c169556bc8d3782fca4/assets';
  var CDN_ANIM = 'https://cdn.jsdelivr.net/gh/Tarikul-Islam-Anik/Animated-Fluent-Emojis@55e1dceff489121c3f7c7a7ec4f4d401d2cbd53e/Emojis';
  var thisScript = document.currentScript;
  var LOCAL = thisScript && thisScript.dataset ? thisScript.dataset.base || null : null;

  /* Curated storytelling map.  key (kebab) -> { n: display name, c: category, g: glyph }.
     The snake-case static filename is derived from the display name, so adding
     an emoji is one line. Categories are the Animated-Fluent-Emojis folders. */
  var MAP = {
    'rocket': {
      n: 'Rocket',
      c: 'Travel and places',
      g: '🚀'
    },
    'fire': {
      n: 'Fire',
      c: 'Travel and places',
      g: '🔥'
    },
    'high-voltage': {
      n: 'High voltage',
      c: 'Travel and places',
      g: '⚡'
    },
    'light-bulb': {
      n: 'Light bulb',
      c: 'Objects',
      g: '💡'
    },
    'sparkles': {
      n: 'Sparkles',
      c: 'Activities',
      g: '✨'
    },
    'star': {
      n: 'Star',
      c: 'Travel and places',
      g: '⭐'
    },
    'glowing-star': {
      n: 'Glowing star',
      c: 'Travel and places',
      g: '🌟'
    },
    'chart-increasing': {
      n: 'Chart increasing',
      c: 'Objects',
      g: '📈'
    },
    'chart-decreasing': {
      n: 'Chart decreasing',
      c: 'Objects',
      g: '📉'
    },
    'bar-chart': {
      n: 'Bar chart',
      c: 'Objects',
      g: '📊'
    },
    'direct-hit': {
      n: 'Bullseye',
      c: 'Activities',
      g: '🎯'
    },
    'trophy': {
      n: 'Trophy',
      c: 'Activities',
      g: '🏆'
    },
    'party-popper': {
      n: 'Party popper',
      c: 'Activities',
      g: '🎉'
    },
    'hundred-points': {
      n: 'Hundred points',
      c: 'Smilies',
      g: '💯'
    },
    'handshake': {
      n: 'Handshake',
      c: 'Hand gestures',
      g: '🤝'
    },
    'thumbs-up': {
      n: 'Thumbs up',
      c: 'Hand gestures',
      g: '👍'
    },
    'clapping-hands': {
      n: 'Clapping hands',
      c: 'Hand gestures',
      g: '👏'
    },
    'raising-hands': {
      n: 'Raising hands',
      c: 'Hand gestures',
      g: '🙌'
    },
    'person-raising-hand': {
      n: 'Person raising hand',
      c: 'People',
      ca: 'People with activities',
      g: '🙋',
      t: 1
    },
    'man-raising-hand': {
      n: 'Man raising hand',
      c: 'People',
      ca: 'People with activities',
      g: '🙋‍♂️',
      t: 1
    },
    'woman-raising-hand': {
      n: 'Woman raising hand',
      c: 'People',
      ca: 'People with activities',
      g: '🙋‍♀️',
      t: 1
    },
    'folded-hands': {
      n: 'Folded hands',
      c: 'Hand gestures',
      g: '🙏'
    },
    'flexed-biceps': {
      n: 'Flexed biceps',
      c: 'Hand gestures',
      g: '💪'
    },
    'brain': {
      n: 'Brain',
      c: 'Smilies',
      g: '🧠'
    },
    'eyes': {
      n: 'Eyes',
      c: 'Smilies',
      g: '👀'
    },
    'robot': {
      n: 'Robot',
      c: 'Smilies',
      g: '🤖'
    },
    'money-bag': {
      n: 'Money bag',
      c: 'Objects',
      g: '💰'
    },
    'money-with-wings': {
      n: 'Money with wings',
      c: 'Objects',
      g: '💸'
    },
    'briefcase': {
      n: 'Briefcase',
      c: 'Objects',
      g: '💼'
    },
    'globe-asia': {
      n: 'Globe showing asia-australia',
      c: 'Travel and places',
      g: '🌏'
    },
    'globe-europe': {
      n: 'Globe showing europe-africa',
      c: 'Travel and places',
      g: '🌍'
    },
    'globe-americas': {
      n: 'Globe showing americas',
      c: 'Travel and places',
      g: '🌎'
    },
    'world-map': {
      n: 'World map',
      c: 'Travel and places',
      g: '🗺️'
    },
    'compass': {
      n: 'Compass',
      c: 'Travel and places',
      g: '🧭'
    },
    'telescope': {
      n: 'Telescope',
      c: 'Objects',
      g: '🔭'
    },
    'magnifying-glass': {
      n: 'Magnifying glass tilted left',
      c: 'Objects',
      g: '🔍'
    },
    'crystal-ball': {
      n: 'Crystal ball',
      c: 'Activities',
      g: '🔮'
    },
    'puzzle-piece': {
      n: 'Puzzle piece',
      c: 'Activities',
      g: '🧩'
    },
    'gear': {
      n: 'Gear',
      c: 'Objects',
      g: '⚙️'
    },
    'wrench': {
      n: 'Wrench',
      c: 'Objects',
      g: '🔧'
    },
    'hammer': {
      n: 'Hammer',
      c: 'Objects',
      g: '🔨'
    },
    'key': {
      n: 'Key',
      c: 'Objects',
      g: '🔑'
    },
    'locked': {
      n: 'Locked',
      c: 'Objects',
      g: '🔒'
    },
    'unlocked': {
      n: 'Unlocked',
      c: 'Objects',
      g: '🔓'
    },
    'link': {
      n: 'Link',
      c: 'Objects',
      g: '🔗'
    },
    'megaphone': {
      n: 'Megaphone',
      c: 'Objects',
      g: '📣'
    },
    'loudspeaker': {
      n: 'Loudspeaker',
      c: 'Objects',
      g: '📢'
    },
    'bell': {
      n: 'Bell',
      c: 'Objects',
      g: '🔔'
    },
    'speech-balloon': {
      n: 'Speech balloon',
      c: 'Symbols',
      g: '💬'
    },
    'thought-balloon': {
      n: 'Thought balloon',
      c: 'Symbols',
      g: '💭'
    },
    'memo': {
      n: 'Memo',
      c: 'Objects',
      g: '📝'
    },
    'books': {
      n: 'Books',
      c: 'Objects',
      g: '📚'
    },
    'pushpin': {
      n: 'Pushpin',
      c: 'Objects',
      g: '📌'
    },
    'calendar': {
      n: 'Calendar',
      c: 'Objects',
      g: '📅'
    },
    'package': {
      n: 'Package',
      c: 'Objects',
      g: '📦'
    },
    'envelope': {
      n: 'Envelope',
      c: 'Objects',
      g: '✉️'
    },
    'file-folder': {
      n: 'File folder',
      c: 'Objects',
      g: '📁'
    },
    'clapper-board': {
      n: 'Clapper board',
      c: 'Objects',
      g: '🎬'
    },
    'mobile-phone': {
      n: 'Mobile phone',
      c: 'Objects',
      g: '📱'
    },
    'laptop': {
      n: 'Laptop',
      c: 'Objects',
      g: '💻'
    },
    'seedling': {
      n: 'Seedling',
      c: 'Animals and nature',
      g: '🌱'
    },
    'alarm-clock': {
      n: 'Alarm clock',
      c: 'Travel and places',
      g: '⏰'
    },
    'hourglass-done': {
      n: 'Hourglass done',
      c: 'Travel and places',
      g: '⌛'
    },
    'hourglass': {
      n: 'Hourglass not done',
      c: 'Travel and places',
      g: '⏳'
    },
    'check-mark': {
      n: 'Check mark button',
      c: 'Symbols',
      g: '✅'
    },
    'cross-mark': {
      n: 'Cross mark',
      c: 'Symbols',
      g: '❌'
    },
    'warning': {
      n: 'Warning',
      c: 'Symbols',
      g: '⚠️'
    },
    'newspaper': {
      n: 'Newspaper',
      c: 'Objects',
      g: '📰'
    },
    'rolled-up-newspaper': {
      n: 'Rolled-up newspaper',
      c: 'Objects',
      g: '🗞️'
    },
    'studio-microphone': {
      n: 'Studio microphone',
      c: 'Objects',
      g: '🎙️'
    },
    'television': {
      n: 'Television',
      c: 'Objects',
      g: '📺'
    },
    'movie-camera': {
      n: 'Movie camera',
      c: 'Objects',
      g: '🎥'
    },
    'camera': {
      n: 'Camera',
      c: 'Objects',
      g: '📷'
    },
    'satellite-antenna': {
      n: 'Satellite antenna',
      c: 'Objects',
      g: '📡'
    },
    'speaking-head': {
      n: 'Speaking head',
      c: 'People',
      g: '🗣️'
    }
  };
  function snake(name) {
    // keep hyphens — microsoft filenames preserve them (e.g. asia-australia)
    return String(name).toLowerCase().replace(/[^a-z0-9-]+/g, '_').replace(/^_|_$/g, '');
  }
  function titleCase(name) {
    return String(name).split(' ').map(function (w) {
      return w.split('-').map(function (p) {
        return p ? p.charAt(0).toUpperCase() + p.slice(1) : p;
      }).join('-');
    }).join(' ');
  }
  function kebab(name) {
    return String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function resolve(name) {
    if (!name) return null;
    var k = kebab(name);
    if (MAP[k]) return Object.assign({
      key: k
    }, MAP[k]);
    for (var key in MAP) {
      if (MAP[key].g === name) return Object.assign({
        key: key
      }, MAP[key]);
    }
    for (var key2 in MAP) {
      if (kebab(MAP[key2].n) === k) return Object.assign({
        key: key2
      }, MAP[key2]);
    }
    return null;
  }
  function styleBits(v) {
    if (v === 'flat') return {
      f: 'Flat',
      s: 'flat',
      e: 'svg'
    };
    if (v === '3d') return {
      f: '3D',
      s: '3d',
      e: 'png'
    };
    if (v === 'hc') return {
      f: 'High Contrast',
      s: 'high_contrast',
      e: 'svg'
    };
    return {
      f: 'Color',
      s: 'color',
      e: 'svg'
    };
  }
  function cdnStatic(e, v) {
    var b = styleBits(v);
    return CDN_STATIC + '/' + encodeURIComponent(e.n) + '/' + encodeURIComponent(b.f) + '/' + snake(e.n) + '_' + b.s + '.' + b.e;
  }
  function cdnAnim(e) {
    return CDN_ANIM + '/' + encodeURIComponent(e.c) + '/' + encodeURIComponent(titleCase(e.n)) + '.png';
  }
  function localUrl(e, v) {
    if (!LOCAL) return null;
    if (v === 'animated') return LOCAL.replace(/\/$/, '') + '/animated/' + e.key + '.png';
    var b = styleBits(v);
    return LOCAL.replace(/\/$/, '') + '/' + (v === 'color' ? 'color' : v) + '/' + e.key + '.' + b.e;
  }
  // Public URL helper — best primary URL (local if a base is set, else CDN).
  function url(name, variant) {
    var e = resolve(name);
    if (!e) return null;
    var v = (variant || 'color').toLowerCase();
    return localUrl(e, v) || (v === 'animated' ? cdnAnim(e) : cdnStatic(e, v));
  }

  // tone key -> microsoft folder + filename suffix, and Tarikul animated words.
  // '' = the default (microsoft nests it under a "Default" folder for toneable emoji).
  var TONES = {
    '': {
      folder: 'Default',
      file: 'default',
      anim: ''
    },
    'light': {
      folder: 'Light',
      file: 'light',
      anim: 'Light Skin Tone'
    },
    'medium-light': {
      folder: 'Medium-Light',
      file: 'medium-light',
      anim: 'Medium-Light Skin Tone'
    },
    'medium': {
      folder: 'Medium',
      file: 'medium',
      anim: 'Medium Skin Tone'
    },
    'medium-dark': {
      folder: 'Medium-Dark',
      file: 'medium-dark',
      anim: 'Medium-Dark Skin Tone'
    },
    'dark': {
      folder: 'Dark',
      file: 'dark',
      anim: 'Dark Skin Tone'
    }
  };
  function toneOf(t) {
    return TONES[(t || '').toLowerCase()] || TONES[''];
  }
  // animated (Tarikul): "<Name>[ <Tone> Skin Tone].png" in the category folder
  function cdnAnimToned(e, t) {
    if (!e.t) return cdnAnim(e);
    var T = toneOf(t);
    var nm = T.anim ? titleCase(e.n) + ' ' + T.anim : titleCase(e.n);
    var cat = T.anim && e.ca ? e.ca : e.c; // toned variants can live in a different category folder
    return CDN_ANIM + '/' + encodeURIComponent(cat) + '/' + encodeURIComponent(nm) + '.png';
  }
  // static (microsoft): toneable emoji nest under "<Name>/<Folder>/<Style>/<snake>_<style>_<tone>.<ext>"
  function cdnStaticToned(e, v, t) {
    if (!e.t) return cdnStatic(e, v);
    var b = styleBits(v),
      T = toneOf(t);
    return CDN_STATIC + '/' + encodeURIComponent(e.n) + '/' + encodeURIComponent(T.folder) + '/' + encodeURIComponent(b.f) + '/' + snake(e.n) + '_' + b.s + '_' + T.file + '.' + b.e;
  }

  // Render the image into a SHADOW ROOT — the DC/React host owns the light DOM
  // and will wipe any <img> appended there, so it must live in shadow.
  function render(el) {
    var name = el.getAttribute('name') || (el.textContent || '').trim();
    var variant = (el.getAttribute('variant') || 'color').toLowerCase();
    var tone = el.getAttribute('tone') || '';
    var size = el.getAttribute('size') || '1em';
    if (/^\d+(\.\d+)?$/.test(size)) size = size + 'px';
    var root = el.shadowRoot || el.attachShadow({
      mode: 'open'
    });
    var e = resolve(name);
    if (!e) {
      root.innerHTML = '';
      el.textContent = name || '';
      return;
    }
    var label = el.getAttribute('label') || e.n;
    var toned = e.t && toneOf(tone).anim;
    var primary = !toned && localUrl(e, variant) || (variant === 'animated' ? cdnAnimToned(e, tone) : cdnStaticToned(e, variant, tone));
    var colorToned = cdnStaticToned(e, 'color', tone); // same tone, static colour
    var colorPlain = cdnStaticToned(e, 'color', ''); // default tone, static colour
    root.innerHTML = '<img alt="' + label.replace(/"/g, '') + '" role="img" draggable="false" ' + 'style="width:' + size + ';height:' + size + ';display:block;object-fit:contain" />';
    var img = root.firstChild;
    var fallbacks = [colorToned, colorPlain].filter(function (u, i, all) {
      return u !== primary && all.indexOf(u) === i;
    });
    img.onerror = function () {
      if (fallbacks.length) {
        img.src = fallbacks.shift();
        return;
      }
      // All fallbacks exhausted — hide rather than show a browser broken-image glyph.
      img.onerror = null;
      el.style.display = 'none';
    };
    img.src = primary;
    el.style.display = 'inline-flex';
    el.style.alignItems = 'center';
    el.style.justifyContent = 'center';
    el.style.lineHeight = '0';
    el.style.verticalAlign = '-0.18em';
  }
  if (!customElements.get('fluent-emoji')) {
    customElements.define('fluent-emoji', class extends HTMLElement {
      static get observedAttributes() {
        return ['name', 'variant', 'size', 'label', 'tone'];
      }
      connectedCallback() {
        render(this);
      }
      attributeChangedCallback() {
        render(this);
      }
    });
  }
  window.FluentEmoji = {
    map: MAP,
    resolve: resolve,
    url: url,
    names: function () {
      return Object.keys(MAP);
    }
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "assets/emoji/fluent-emoji.js", error: String((e && e.message) || e) }); }

// slides/deck-stage.js
try { (() => {
/**
 * <deck-stage> — reusable web component for HTML decks.
 *
 * Handles:
 *  (a) speaker notes — reads <script type="application/json" id="speaker-notes">
 *      and posts {slideIndexChanged: N} to the parent window on nav.
 *  (b) keyboard navigation — ←/→, PgUp/PgDn, Space, Home/End, number keys.
 *  (c) press R to reset to slide 0 (with a tasteful keyboard hint).
 *  (d) bottom-center overlay showing slide count + hints, fades out on idle.
 *  (e) auto-scaling — inner canvas is a fixed design size (default 1920×1080)
 *      scaled with `transform: scale()` to fit the viewport, letterboxed.
 *      Set the `noscale` attribute to render at authored size (1:1) — the
 *      PPTX exporter sets this so its DOM capture sees unscaled geometry.
 *  (f) print — `@media print` lays every slide out as its own page at the
 *      design size, so the browser's Print → Save as PDF produces a clean
 *      one-page-per-slide PDF with no extra setup.
 *  (g) thumbnail rail — resizable left-hand column of per-slide thumbnails
 *      (static clones). Click to navigate; ↑/↓ with a thumbnail focused to
 *      step between slides; drag to reorder; right-click for
 *      Skip / Move up / Move down / Delete (opens a Cancel/Delete confirm
 *      dialog). Drag the rail's right edge to resize; width persists to
 *      localStorage. Skipped slides carry `data-deck-skip`, are dimmed in
 *      the rail, omitted from prev/next navigation, and hidden at print.
 *      The rail is suppressed in presenting mode, on `noscale`, and via
 *      the `no-rail` attribute. Rail mutations dispatch a `deckchange`
 *      CustomEvent on the element: detail = {action, from, to, slide}.
 *
 * Slides are HIDDEN, not unmounted. Non-active slides stay in the DOM with
 * `visibility: hidden` + `opacity: 0`, so their state (videos, iframes,
 * form inputs, React trees) is preserved across navigation.
 *
 * Lifecycle event — the component dispatches a `slidechange` CustomEvent on
 * itself whenever the active slide changes (including the initial mount).
 * The event bubbles and composes out of shadow DOM, so you can listen on
 * the <deck-stage> element or on document:
 *
 *   document.querySelector('deck-stage').addEventListener('slidechange', (e) => {
 *     e.detail.index         // new 0-based index
 *     e.detail.previousIndex // previous index, or -1 on init
 *     e.detail.total         // total slide count
 *     e.detail.slide         // the new active slide element
 *     e.detail.previousSlide // the prior slide element, or null on init
 *     e.detail.reason        // 'init' | 'keyboard' | 'click' | 'tap' | 'api'
 *   });
 *
 * Persistence: none at the deck level. The host app keeps the current slide
 * in its own URL (?slide=) and re-delivers it via location.hash on load, so a
 * bare load with no hash always starts at slide 1.
 *
 * Usage:
 *   <style>deck-stage:not(:defined){visibility:hidden}</style>
 *   <deck-stage width="1920" height="1080">
 *     <section data-label="Title">...</section>
 *     <section data-label="Agenda">...</section>
 *   </deck-stage>
 *   <script src="deck-stage.js"></script>
 *
 * The :not(:defined) rule prevents a flash of the first slide at its
 * authored styles before this script runs and attaches the shadow root.
 *
 * Slides are the direct element children of <deck-stage>. Each slide is
 * automatically tagged with:
 *   - data-screen-label="NN Label"   (1-indexed, for comment flow)
 *   - data-om-validate="no_overflowing_text,no_overlapping_text,slide_sized_text"
 */

(() => {
  const DESIGN_W_DEFAULT = 1920;
  const DESIGN_H_DEFAULT = 1080;
  const OVERLAY_HIDE_MS = 1800;
  const VALIDATE_ATTR = 'no_overflowing_text,no_overlapping_text,slide_sized_text';
  const pad2 = n => String(n).padStart(2, '0');
  const stylesheet = `
    :host {
      position: fixed;
      inset: 0;
      display: block;
      background: #000;
      color: #fff;
      font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif;
      overflow: hidden;
    }
    /* connectedCallback holds this until document.fonts.ready (capped 2s) so
     * the first visible paint has the deck's real typography + final rail
     * layout. opacity (not visibility) so the active slide can't un-hide
     * itself via the ::slotted([data-deck-active]) visibility:visible rule.
     * Only the stage/rail hide — the black :host background stays, so the
     * iframe doesn't flash the page's default white. */
    :host([data-fonts-pending]) .stage,
    :host([data-fonts-pending]) .rail { opacity: 0; pointer-events: none; }

    .stage {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .canvas {
      position: relative;
      transform-origin: center center;
      flex-shrink: 0;
      background: #fff;
      will-change: transform;
    }

    /* Slides live in light DOM (via <slot>) so authored CSS still applies.
       We absolutely position each slotted child to stack them. */
    ::slotted(*) {
      position: absolute !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      box-sizing: border-box !important;
      overflow: hidden;
      opacity: 0;
      pointer-events: none;
      visibility: hidden;
    }
    ::slotted([data-deck-active]) {
      opacity: 1;
      pointer-events: auto;
      visibility: visible;
    }

    /* Tap zones for mobile — back/forward thirds like Stories.
       Transparent, no visible UI, don't block the overlay. */
    .tapzones {
      position: fixed;
      inset: 0;
      display: flex;
      z-index: 2147482000;
      pointer-events: none;
    }
    .tapzone {
      flex: 1;
      pointer-events: auto;
      -webkit-tap-highlight-color: transparent;
    }
    /* Only activate tap zones on coarse pointers (touch devices). */
    @media (hover: hover) and (pointer: fine) {
      .tapzones { display: none; }
    }

    .overlay {
      position: fixed;
      left: 50%;
      bottom: 22px;
      transform: translate(-50%, 6px) scale(0.92);
      filter: blur(6px);
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 4px;
      background: #000;
      color: #fff;
      border-radius: 999px;
      font-size: 12px;
      font-feature-settings: "tnum" 1;
      letter-spacing: 0.01em;
      opacity: 0;
      pointer-events: none;
      transition: opacity 260ms ease, transform 260ms cubic-bezier(.2,.8,.2,1), filter 260ms ease;
      transform-origin: center bottom;
      z-index: 2147483000;
      user-select: none;
    }
    .overlay[data-visible] {
      opacity: 1;
      pointer-events: auto;
      transform: translate(-50%, 0) scale(1);
      filter: blur(0);
    }

    .btn {
      appearance: none;
      -webkit-appearance: none;
      background: transparent;
      border: 0;
      margin: 0;
      padding: 0;
      color: inherit;
      font: inherit;
      cursor: default;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 28px;
      min-width: 28px;
      border-radius: 999px;
      color: rgba(255,255,255,0.72);
      transition: background 140ms ease, color 140ms ease;
      -webkit-tap-highlight-color: transparent;
    }
    .btn:hover { background: rgba(255,255,255,0.12); color: #fff; }
    .btn:active { background: rgba(255,255,255,0.18); }
    .btn:focus { outline: none; }
    .btn:focus-visible { outline: none; }
    .btn::-moz-focus-inner { border: 0; }
    .btn svg { width: 14px; height: 14px; display: block; }
    .btn.reset {
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.02em;
      padding: 0 10px 0 12px;
      gap: 6px;
      color: rgba(255,255,255,0.72);
    }
    .btn.reset .kbd {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 16px;
      height: 16px;
      padding: 0 4px;
      font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
      font-size: 10px;
      line-height: 1;
      color: rgba(255,255,255,0.88);
      background: rgba(255,255,255,0.12);
      border-radius: 4px;
    }

    .count {
      font-variant-numeric: tabular-nums;
      color: #fff;
      font-weight: 500;
      padding: 0 8px;
      min-width: 42px;
      text-align: center;
      font-size: 12px;
    }
    .count .sep { color: rgba(255,255,255,0.45); margin: 0 3px; font-weight: 400; }
    .count .total { color: rgba(255,255,255,0.55); }

    .divider {
      width: 1px;
      height: 14px;
      background: rgba(255,255,255,0.18);
      margin: 0 2px;
    }

    /* ── Thumbnail rail ──────────────────────────────────────────────────
       Fixed column on the left; each thumbnail is a static deep-clone of
       the light-DOM slide scaled into a 16:9 (or design-aspect) frame. The
       stage re-fits around it (see _fit); hidden during present / noscale
       / print so capture geometry and fullscreen output are unchanged. */
    .rail {
      position: fixed;
      left: 0;
      top: 0;
      bottom: 0;
      width: var(--deck-rail-w, 188px);
      background: #141414;
      border-right: 1px solid rgba(255,255,255,0.08);
      overflow-y: auto;
      overflow-x: hidden;
      padding: 12px 10px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 12px;
      z-index: 2147482500;
      scrollbar-width: thin;
      scrollbar-color: rgba(255,255,255,0.18) transparent;
    }
    .rail::-webkit-scrollbar { width: 8px; }
    .rail::-webkit-scrollbar-track { background: transparent; margin: 2px; }
    .rail::-webkit-scrollbar-thumb {
      background: rgba(255,255,255,0.18);
      border-radius: 4px;
      border: 2px solid transparent;
      background-clip: content-box;
    }
    .rail::-webkit-scrollbar-thumb:hover {
      background: rgba(255,255,255,0.28);
      border: 2px solid transparent;
      background-clip: content-box;
    }
    :host([no-rail]) .rail,
    :host([noscale]) .rail { display: none; }
    .rail[data-presenting] { display: none; }
    /* User-driven show/hide (the TweaksPanel toggle) slides instead of
       popping. Transitions are gated on :host([data-rail-anim]) — set only
       for the 200ms around the toggle — so window-resize and rail-width
       drag (which also call _fit) don't lag behind the cursor. */
    .rail[data-user-hidden] { transform: translateX(-100%); }
    :host([data-rail-anim]) .rail { transition: transform 200ms cubic-bezier(.3,.7,.4,1); }
    :host([data-rail-anim]) .stage { transition: left 200ms cubic-bezier(.3,.7,.4,1); }
    :host([data-rail-anim]) .canvas { transition: transform 200ms cubic-bezier(.3,.7,.4,1); }
    /* transition shorthand replaces rather than merges — repeat the base
       .overlay opacity/transform/filter transitions so visibility changes
       during the 200ms toggle window still fade instead of popping. */
    :host([data-rail-anim]) .overlay {
      transition: margin-left 200ms cubic-bezier(.3,.7,.4,1),
                  opacity 260ms ease,
                  transform 260ms cubic-bezier(.2,.8,.2,1),
                  filter 260ms ease;
    }
    :host([data-rail-anim]) .tapzones { transition: left 200ms cubic-bezier(.3,.7,.4,1); }

    .thumb {
      position: relative;
      display: flex;
      align-items: flex-start;
      gap: 8px;
      cursor: pointer;
      user-select: none;
    }
    .thumb .num {
      width: 16px;
      flex-shrink: 0;
      font-size: 11px;
      font-weight: 500;
      text-align: right;
      color: rgba(255,255,255,0.55);
      padding-top: 2px;
      font-variant-numeric: tabular-nums;
    }
    .thumb .frame {
      position: relative;
      flex: 1;
      min-width: 0;
      aspect-ratio: var(--deck-aspect);
      background: #fff;
      border-radius: 4px;
      outline: 2px solid transparent;
      outline-offset: 0;
      overflow: hidden;
      transition: outline-color 120ms ease;
    }
    .thumb:hover .frame { outline-color: rgba(255,255,255,0.25); }
    .thumb { outline: none; }
    .thumb:focus-visible .frame { outline-color: rgba(255,255,255,0.5); }
    .thumb[data-current] .num { color: #fff; }
    .thumb[data-current] .frame { outline-color: #D97757; }
    .thumb[data-dragging] { opacity: 0.35; }
    .thumb::before {
      content: '';
      position: absolute;
      left: 24px;
      right: 0;
      height: 3px;
      border-radius: 2px;
      background: #D97757;
      opacity: 0;
      pointer-events: none;
    }
    .thumb[data-drop="before"]::before { top: -8px; opacity: 1; }
    .thumb[data-drop="after"]::before { bottom: -8px; opacity: 1; }
    .thumb[data-skip] .frame { opacity: 0.35; }
    .thumb[data-skip] .frame::after {
      content: 'Skipped';
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0,0,0,0.45);
      color: #fff;
      font-size: 10px;
      font-weight: 500;
      letter-spacing: 0.04em;
    }

    .ctxmenu {
      position: fixed;
      min-width: 150px;
      padding: 4px;
      background: #242424;
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 7px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.45);
      z-index: 2147483100;
      display: none;
      font-size: 12px;
    }
    .ctxmenu[data-open] { display: block; }
    .ctxmenu button {
      display: block;
      width: 100%;
      appearance: none;
      border: 0;
      background: transparent;
      color: #e8e8e8;
      font: inherit;
      text-align: left;
      padding: 6px 10px;
      border-radius: 4px;
      cursor: pointer;
    }
    .ctxmenu button:hover:not(:disabled) { background: rgba(255,255,255,0.08); }
    .ctxmenu button:disabled { opacity: 0.35; cursor: default; }
    .ctxmenu hr {
      border: 0;
      border-top: 1px solid rgba(255,255,255,0.1);
      margin: 4px 2px;
    }

    .rail-resize {
      position: fixed;
      left: calc(var(--deck-rail-w, 188px) - 3px);
      top: 0;
      bottom: 0;
      width: 6px;
      cursor: col-resize;
      z-index: 2147482600;
      touch-action: none;
    }
    .rail-resize:hover,
    .rail-resize[data-dragging] { background: rgba(255,255,255,0.12); }
    :host([no-rail]) .rail-resize,
    :host([noscale]) .rail-resize,
    .rail[data-presenting] + .rail-resize,
    .rail[data-user-hidden] + .rail-resize { display: none; }

    /* Delete-confirm popup — matches the SPA's ConfirmDialog layout
       (title + message body, depressed footer with Cancel / Delete). */
    .confirm-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.45);
      z-index: 2147483200;
      display: none;
      align-items: center;
      justify-content: center;
    }
    .confirm-backdrop[data-open] { display: flex; }
    .confirm {
      width: 320px;
      max-width: calc(100vw - 32px);
      background: #2a2a2a;
      color: #e8e8e8;
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 12px;
      box-shadow: 0 12px 32px rgba(0,0,0,0.5);
      overflow: hidden;
      font-family: inherit;
      animation: deck-confirm-in 0.18s ease;
    }
    @keyframes deck-confirm-in {
      from { opacity: 0; transform: scale(0.96); }
      to { opacity: 1; transform: scale(1); }
    }
    .confirm .body { padding: 20px 20px 16px; }
    .confirm .title { font-size: 14px; font-weight: 600; margin-bottom: 4px; }
    .confirm .msg { font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.65); }
    .confirm .footer {
      padding: 14px 20px;
      background: #1f1f1f;
      border-top: 1px solid rgba(255,255,255,0.08);
      display: flex;
      justify-content: flex-end;
      gap: 8px;
    }
    .confirm button {
      appearance: none;
      font: inherit;
      font-size: 13px;
      font-weight: 500;
      padding: 8px 16px;
      border-radius: 8px;
      cursor: pointer;
    }
    .confirm .cancel {
      background: transparent;
      border: 0;
      color: rgba(255,255,255,0.8);
    }
    .confirm .cancel:hover { background: rgba(255,255,255,0.08); }
    .confirm .danger {
      background: #c96442;
      border: 1px solid rgba(0,0,0,0.15);
      color: #fff;
      box-shadow: 0 1px 3px rgba(166,50,68,0.3), 0 2px 6px rgba(166,50,68,0.18);
    }
    .confirm .danger:hover { background: #b5563a; }

    /* ── Print: one page per slide, no chrome ────────────────────────────
       The screen layout stacks every slide at inset:0 inside a scaled
       canvas; for print we want them in document flow at the authored
       design size so the browser paginates one slide per sheet. The
       @page size is set from the width/height attributes via the inline
       <style id="deck-stage-print-page"> that connectedCallback injects
       into <head> (the @page at-rule has no effect inside shadow DOM). */
    @media print {
      :host {
        position: static;
        inset: auto;
        background: none;
        overflow: visible;
        color: inherit;
      }
      .stage { position: static; display: block; }
      .canvas {
        transform: none !important;
        width: auto !important;
        height: auto !important;
        background: none;
        will-change: auto;
      }
      ::slotted(*) {
        position: relative !important;
        inset: auto !important;
        width: var(--deck-design-w) !important;
        height: var(--deck-design-h) !important;
        box-sizing: border-box !important;
        opacity: 1 !important;
        visibility: visible !important;
        pointer-events: auto;
        break-after: page;
        page-break-after: always;
        break-inside: avoid;
        overflow: hidden;
      }
      /* :last-child alone isn't enough once data-deck-skip hides the
         trailing slide(s) — the last *visible* slide still carries
         break-after:page and prints a blank sheet. _markLastVisible()
         maintains data-deck-last-visible on the last non-skipped slide. */
      ::slotted(*:last-child),
      ::slotted([data-deck-last-visible]) {
        break-after: auto;
        page-break-after: auto;
      }
      ::slotted([data-deck-skip]) { display: none !important; }
      .overlay, .tapzones, .rail, .rail-resize, .ctxmenu, .confirm-backdrop { display: none !important; }
    }
  `;
  class DeckStage extends HTMLElement {
    static get observedAttributes() {
      return ['width', 'height', 'noscale', 'no-rail'];
    }
    constructor() {
      super();
      this._root = this.attachShadow({
        mode: 'open'
      });
      this._index = 0;
      this._slides = [];
      this._notes = [];
      this._hideTimer = null;
      this._mouseIdleTimer = null;
      this._menuIndex = -1;
      this._onKey = this._onKey.bind(this);
      this._onResize = this._onResize.bind(this);
      this._onSlotChange = this._onSlotChange.bind(this);
      this._onMouseMove = this._onMouseMove.bind(this);
      this._onTapBack = this._onTapBack.bind(this);
      this._onTapForward = this._onTapForward.bind(this);
      this._onMessage = this._onMessage.bind(this);
      // Capture-phase close so a click anywhere dismisses the menu, but
      // ignore clicks that land inside the menu itself — otherwise the
      // capture handler runs before the menu's own (bubble) handler and
      // clears _menuIndex out from under it.
      this._onDocClick = e => {
        if (this._menu && e.composedPath && e.composedPath().includes(this._menu)) return;
        this._closeMenu();
      };
    }
    get designWidth() {
      return parseInt(this.getAttribute('width'), 10) || DESIGN_W_DEFAULT;
    }
    get designHeight() {
      return parseInt(this.getAttribute('height'), 10) || DESIGN_H_DEFAULT;
    }
    connectedCallback() {
      // Slides can arrive in batches: remember the slide asked for until it exists.
      if (this._startHash == null) this._startHash = location.hash;
      // Presenter-view popup loads deckUrl?_snthumb=...#N for its prev/cur/
      // next thumbnails — the rail has no business rendering inside those
      // (wrong scale, and it offsets the stage so the thumb shows a gutter).
      if (/[?&]_snthumb=/.test(location.search)) this.setAttribute('no-rail', '');
      this._render();
      this._loadNotes();
      this._syncPrintPageRule();
      window.addEventListener('keydown', this._onKey);
      window.addEventListener('resize', this._onResize);
      window.addEventListener('mousemove', this._onMouseMove, {
        passive: true
      });
      window.addEventListener('message', this._onMessage);
      window.addEventListener('click', this._onDocClick, true);
      // Initial collection + layout happens via slotchange, which fires on mount.
      this._enableRail();
      // A framework that re-renders the slides can drop the mark this component put on the current
      // one (the template runtime does so when the page is served over http), and the stage goes
      // blank until the next key press. Put the mark back.
      this._markObserver = new MutationObserver(() => {
        const cur = this._slides && this._slides[this._index];
        if (cur && cur.parentElement === this && !cur.hasAttribute('data-deck-active')) cur.setAttribute('data-deck-active', '');
      });
      this._markObserver.observe(this, {
        subtree: true,
        attributes: true,
        attributeFilter: ['data-deck-active']
      });
      // Hold the stage hidden until webfonts are ready so the first visible
      // paint has the deck's real typography — the :not(:defined) guard in
      // the page HTML only covers custom-element upgrade, not font load.
      // Capped so a 404'd font URL can't blank the deck indefinitely.
      this.setAttribute('data-fonts-pending', '');
      const reveal = () => this.removeAttribute('data-fonts-pending');
      // rAF first: fonts.ready is a pre-resolved promise until layout has
      // resolved the slotted text's font-family and pushed a FontFace into
      // 'loading'. Reading it here in connectedCallback (parse-time) would
      // settle the race in a microtask before any font fetch starts.
      requestAnimationFrame(() => {
        Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 2000))]).then(reveal, reveal);
      });
    }
    _enableRail() {
      // Idempotent — older host builds still post __omelette_rail_enabled.
      // no-rail guard keeps the observers/stylesheet walk off the cheap path
      // for presenter-popup thumbnail iframes (up to 9 per view).
      if (this._railEnabled || this.hasAttribute('no-rail')) return;
      this._railEnabled = true;
      // Per-viewer preference — restored alongside rail width. Default on;
      // only a stored '0' (from the TweaksPanel toggle) hides it.
      this._railVisible = true;
      try {
        if (localStorage.getItem('deck-stage.railVisible') === '0') this._railVisible = false;
      } catch (e) {}
      // Live thumbnail updates: watch the light-DOM slides for content
      // edits and re-clone just the affected thumb(s), debounced. Ignore
      // the data-deck-* / data-screen-label / data-om-validate attributes
      // this component itself writes so nav and skip don't trigger
      // spurious refreshes.
      const OWN_ATTRS = /^data-(deck-|screen-label$|om-validate$)/;
      this._liveDirty = new Set();
      this._liveObserver = new MutationObserver(records => {
        for (const r of records) {
          if (r.type === 'attributes' && OWN_ATTRS.test(r.attributeName || '')) continue;
          let n = r.target;
          while (n && n.parentElement !== this) n = n.parentElement;
          if (n && this._slideSet && this._slideSet.has(n)) this._liveDirty.add(n);
        }
        if (this._liveDirty.size && !this._liveTimer) {
          this._liveTimer = setTimeout(() => {
            this._liveTimer = null;
            this._liveDirty.forEach(s => this._refreshThumb(s));
            this._liveDirty.clear();
          }, 200);
        }
      });
      this._liveObserver.observe(this, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true
      });
      // Lazy thumbnail materialization — clone the slide only when its
      // frame scrolls into (or near) the rail viewport. rootMargin gives
      // ~4 thumbs of pre-load so fast scrolling doesn't flash blanks.
      this._railObserver = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting && e.target.__deckThumb) {
            this._materialize(e.target.__deckThumb);
          }
        });
      }, {
        root: this._rail,
        rootMargin: '400px 0px'
      });
      // Tweaks typically change CSS vars / attrs OUTSIDE <deck-stage>
      // (on <html>, <body>, a wrapper div, or a <style> tag), which
      // _liveObserver can't see. Re-snapshot author CSS (constructable
      // sheet is shared by reference, so one replaceSync updates every
      // thumb shadow root) and re-sync each thumb host's attrs + custom
      // properties. In-slide DOM mutations are _liveObserver's job.
      // Debounced so slider drags don't thrash.
      this._onTweakChange = () => {
        clearTimeout(this._tweakTimer);
        this._tweakTimer = setTimeout(() => {
          this._snapshotAuthorCss();
          // One getComputedStyle for the whole batch — each
          // getPropertyValue read below reuses the same computed style
          // as long as nothing invalidates layout between thumbs.
          const cs = getComputedStyle(this);
          (this._thumbs || []).forEach(t => {
            if (t.host) this._syncThumbHostAttrs(t.host, cs);
          });
        }, 120);
      };
      window.addEventListener('tweakchange', this._onTweakChange);
      this._snapshotAuthorCss();
      // Build the rail now that it's enabled — slotchange already fired,
      // so _renderRail's early-return skipped the initial build.
      this._syncRailHidden();
      this._renderRail();
      this._fit();
    }

    /** Snapshot document stylesheets into a constructable sheet that each
     *  thumbnail's nested shadow root adopts — so author CSS styles the
     *  cloned slide content without touching this component's chrome.
     *  Cross-origin sheets throw on .cssRules — skip them. Re-callable:
     *  the existing constructable sheet is reused via replaceSync so every
     *  already-adopted shadow root picks up the fresh CSS without re-adopt. */
    _snapshotAuthorCss() {
      // :root in an adopted sheet inside a shadow root matches nothing
      // (only the document root qualifies), so author rules like
      // `:root[data-voice="modern"] .serif` never reach the clones.
      // Rewrite :root → :host and mirror <html>'s data-*/class/lang onto
      // each thumb host (see _syncThumbHostAttrs) so the same selectors
      // match inside the thumbnail's shadow tree.
      const authorCss = Array.from(document.styleSheets).map(sh => {
        try {
          return Array.from(sh.cssRules).map(r => r.cssText).join('\n');
        } catch (e) {
          return '';
        }
      }).join('\n')
      // The shadow host is featureless outside the functional :host(...)
      // form, so any compound on :root — [attr], .class, #id, :pseudo —
      // must become :host(<compound>) not :host<compound>. Same for the
      // html type selector (Tailwind class-strategy dark mode emits
      // html.dark; Pico uses html[data-theme]), which has nothing to
      // match inside the thumb's shadow tree.
      .replace(/:root((?:\[[^\]]*\]|[.#][-\w]+|:[-\w]+(?:\([^)]*\))?)+)/g, ':host($1)').replace(/:root\b/g, ':host').replace(/(^|[\s,>~+(}])html((?:\[[^\]]*\]|[.#][-\w]+|:[-\w]+(?:\([^)]*\))?)+)(?![-\w])/g, '$1:host($2)').replace(/(^|[\s,>~+(}])html(?![-\w])/g, '$1:host');
      // Every custom property the author references. _syncThumbHostAttrs
      // mirrors each one's *computed* value at <deck-stage> onto the
      // thumb host so the live value wins over the :host default above
      // regardless of which ancestor the tweak wrote to (<html>, <body>,
      // a wrapper div, or the deck-stage element itself all inherit
      // down to getComputedStyle(this)).
      this._authorVars = new Set(authorCss.match(/--[\w-]+/g) || []);
      try {
        if (!this._adoptedSheet) this._adoptedSheet = new CSSStyleSheet();
        this._adoptedSheet.replaceSync(authorCss);
      } catch (e) {
        this._adoptedSheet = null;
        this._authorCss = authorCss;
      }
    }
    _syncThumbHostAttrs(host, cs) {
      const de = document.documentElement;
      // setAttribute overwrites but can't delete — an attr removed from
      // <html> (toggleAttribute off, classList emptied) would linger on
      // the host and :host([data-*]) / :host(.foo) rules would keep
      // matching. Remove stale mirrored attrs first; iterate backward
      // because removeAttribute mutates the live NamedNodeMap.
      for (let i = host.attributes.length - 1; i >= 0; i--) {
        const n = host.attributes[i].name;
        if ((n.startsWith('data-') || n === 'class' || n === 'lang') && !de.hasAttribute(n)) {
          host.removeAttribute(n);
        }
      }
      for (const a of de.attributes) {
        if (a.name.startsWith('data-') || a.name === 'class' || a.name === 'lang') {
          host.setAttribute(a.name, a.value);
        }
      }
      // The :root→:host rewrite in _snapshotAuthorCss pins each custom
      // property to its stylesheet default on the thumb host, shadowing
      // the live value that would otherwise inherit. Tweaks can write the
      // live value on any ancestor — <html>, <body>, a wrapper div, the
      // deck-stage element — so read it as the *computed* value at
      // <deck-stage> (which sees the whole inheritance chain) rather than
      // trying to guess which element the author wrote to. Inline on the
      // host beats the :host{} rule. remove-stale covers vars dropped
      // from the stylesheet between snapshots.
      const vars = this._authorVars || new Set();
      for (let i = host.style.length - 1; i >= 0; i--) {
        const p = host.style[i];
        if (p.startsWith('--') && !vars.has(p)) host.style.removeProperty(p);
      }
      const live = cs || getComputedStyle(this);
      vars.forEach(p => {
        const v = live.getPropertyValue(p);
        if (v) host.style.setProperty(p, v.trim());else host.style.removeProperty(p);
      });
    }
    disconnectedCallback() {
      window.removeEventListener('keydown', this._onKey);
      window.removeEventListener('resize', this._onResize);
      window.removeEventListener('mousemove', this._onMouseMove);
      window.removeEventListener('message', this._onMessage);
      window.removeEventListener('click', this._onDocClick, true);
      if (this._hideTimer) clearTimeout(this._hideTimer);
      if (this._mouseIdleTimer) clearTimeout(this._mouseIdleTimer);
      if (this._liveTimer) clearTimeout(this._liveTimer);
      if (this._tweakTimer) clearTimeout(this._tweakTimer);
      if (this._railAnimTimer) clearTimeout(this._railAnimTimer);
      if (this._scaleRaf) cancelAnimationFrame(this._scaleRaf);
      if (this._liveObserver) this._liveObserver.disconnect();
      if (this._markObserver) this._markObserver.disconnect();
      if (this._railObserver) this._railObserver.disconnect();
      if (this._onTweakChange) window.removeEventListener('tweakchange', this._onTweakChange);
    }
    attributeChangedCallback() {
      if (this._canvas) {
        this._canvas.style.width = this.designWidth + 'px';
        this._canvas.style.height = this.designHeight + 'px';
        this._canvas.style.setProperty('--deck-design-w', this.designWidth + 'px');
        this._canvas.style.setProperty('--deck-design-h', this.designHeight + 'px');
        if (this._rail) {
          this._rail.style.setProperty('--deck-aspect', this.designWidth + '/' + this.designHeight);
        }
        this._fit();
        this._scaleThumbs();
        this._syncPrintPageRule();
      }
    }
    _render() {
      const style = document.createElement('style');
      style.textContent = stylesheet;
      const stage = document.createElement('div');
      stage.className = 'stage';
      const canvas = document.createElement('div');
      canvas.className = 'canvas';
      canvas.style.width = this.designWidth + 'px';
      canvas.style.height = this.designHeight + 'px';
      canvas.style.setProperty('--deck-design-w', this.designWidth + 'px');
      canvas.style.setProperty('--deck-design-h', this.designHeight + 'px');
      const slot = document.createElement('slot');
      slot.addEventListener('slotchange', this._onSlotChange);
      canvas.appendChild(slot);
      stage.appendChild(canvas);

      // Tap zones (mobile): left third = back, right third = forward.
      const tapzones = document.createElement('div');
      tapzones.className = 'tapzones export-hidden';
      tapzones.setAttribute('aria-hidden', 'true');
      tapzones.setAttribute('data-noncommentable', '');
      const tzBack = document.createElement('div');
      tzBack.className = 'tapzone tapzone--back';
      const tzMid = document.createElement('div');
      tzMid.className = 'tapzone tapzone--mid';
      tzMid.style.pointerEvents = 'none';
      const tzFwd = document.createElement('div');
      tzFwd.className = 'tapzone tapzone--fwd';
      tzBack.addEventListener('click', this._onTapBack);
      tzFwd.addEventListener('click', this._onTapForward);
      tapzones.append(tzBack, tzMid, tzFwd);

      // Overlay: compact, solid black, with clickable controls.
      const overlay = document.createElement('div');
      overlay.className = 'overlay export-hidden';
      overlay.setAttribute('role', 'toolbar');
      overlay.setAttribute('aria-label', 'Deck controls');
      overlay.setAttribute('data-noncommentable', '');
      overlay.innerHTML = `
        <button class="btn prev" type="button" aria-label="Previous slide" title="Previous (←)">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg>
        </button>
        <span class="count" aria-live="polite"><span class="current">1</span><span class="sep">/</span><span class="total">1</span></span>
        <button class="btn next" type="button" aria-label="Next slide" title="Next (→)">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>
        </button>
        <span class="divider"></span>
        <button class="btn reset" type="button" aria-label="Reset to first slide" title="Reset (R)">Reset<span class="kbd">R</span></button>
      `;
      overlay.querySelector('.prev').addEventListener('click', () => this._advance(-1, 'click'));
      overlay.querySelector('.next').addEventListener('click', () => this._advance(1, 'click'));
      overlay.querySelector('.reset').addEventListener('click', () => this._go(0, 'click'));

      // Thumbnail rail + context menu. Thumbnails are populated in
      // _renderRail() after _collectSlides().
      const rail = document.createElement('div');
      rail.className = 'rail export-hidden';
      rail.setAttribute('data-noncommentable', '');
      rail.style.setProperty('--deck-aspect', this.designWidth + '/' + this.designHeight);
      // Edge auto-scroll while dragging a thumb near the rail's top/bottom
      // so off-screen drop targets are reachable. Native dragover fires
      // continuously while the pointer is stationary, so a per-event nudge
      // (ramped by edge proximity) is enough — no rAF loop needed.
      rail.addEventListener('dragover', e => {
        if (this._dragFrom == null) return;
        const r = rail.getBoundingClientRect();
        const EDGE = 40;
        const dt = e.clientY - r.top;
        const db = r.bottom - e.clientY;
        if (dt < EDGE) rail.scrollTop -= Math.ceil((EDGE - dt) / 3);else if (db < EDGE) rail.scrollTop += Math.ceil((EDGE - db) / 3);
      });
      const menu = document.createElement('div');
      menu.className = 'ctxmenu export-hidden';
      menu.setAttribute('data-noncommentable', '');
      menu.innerHTML = `
        <button type="button" data-act="skip">Skip slide</button>
        <button type="button" data-act="up">Move up</button>
        <button type="button" data-act="down">Move down</button>
        <hr>
        <button type="button" data-act="delete">Delete slide</button>
      `;
      menu.addEventListener('click', e => {
        const act = e.target && e.target.getAttribute && e.target.getAttribute('data-act');
        if (!act) return;
        const i = this._menuIndex;
        this._closeMenu();
        if (act === 'skip') this._toggleSkip(i);else if (act === 'up') this._moveSlide(i, i - 1);else if (act === 'down') this._moveSlide(i, i + 1);else if (act === 'delete') this._openConfirm(i);
      });
      menu.addEventListener('contextmenu', e => e.preventDefault());

      // Rail resize handle — drag to set --deck-rail-w, persisted to
      // localStorage so the width survives reloads.
      const resize = document.createElement('div');
      resize.className = 'rail-resize export-hidden';
      resize.setAttribute('data-noncommentable', '');
      resize.addEventListener('pointerdown', e => {
        e.preventDefault();
        resize.setPointerCapture(e.pointerId);
        resize.setAttribute('data-dragging', '');
        const move = ev => this._setRailWidth(ev.clientX);
        const up = () => {
          resize.removeEventListener('pointermove', move);
          resize.removeEventListener('pointerup', up);
          resize.removeEventListener('pointercancel', up);
          resize.removeAttribute('data-dragging');
          try {
            localStorage.setItem('deck-stage.railWidth', String(this._railPx));
          } catch (err) {}
        };
        resize.addEventListener('pointermove', move);
        resize.addEventListener('pointerup', up);
        resize.addEventListener('pointercancel', up);
      });

      // Delete-confirm dialog — mirrors the SPA's ConfirmDialog layout.
      const confirm = document.createElement('div');
      confirm.className = 'confirm-backdrop export-hidden';
      confirm.setAttribute('data-noncommentable', '');
      confirm.innerHTML = `
        <div class="confirm" role="dialog" aria-modal="true">
          <div class="body">
            <div class="title">Delete slide?</div>
            <div class="msg">This slide will be removed from the deck.</div>
          </div>
          <div class="footer">
            <button type="button" class="cancel">Cancel</button>
            <button type="button" class="danger">Delete</button>
          </div>
        </div>
      `;
      confirm.addEventListener('click', e => {
        if (e.target === confirm) this._closeConfirm();
      });
      confirm.querySelector('.cancel').addEventListener('click', () => this._closeConfirm());
      confirm.querySelector('.danger').addEventListener('click', () => {
        const i = this._confirmIndex;
        this._closeConfirm();
        this._deleteSlide(i);
      });
      this._root.append(style, rail, resize, stage, tapzones, overlay, menu, confirm);
      this._canvas = canvas;
      this._slot = slot;
      this._overlay = overlay;
      this._tapzones = tapzones;
      this._rail = rail;
      this._resize = resize;
      this._menu = menu;
      this._confirm = confirm;
      this._countEl = overlay.querySelector('.current');
      this._totalEl = overlay.querySelector('.total');

      // Restore persisted rail width.
      let rw = 188;
      try {
        const s = localStorage.getItem('deck-stage.railWidth');
        if (s) rw = parseInt(s, 10) || rw;
      } catch (err) {}
      this._setRailWidth(rw);
      this._syncRailHidden();
    }
    _setRailWidth(px) {
      const w = Math.max(120, Math.min(360, Math.round(px)));
      this._railPx = w;
      this.style.setProperty('--deck-rail-w', w + 'px');
      this._fit();
      // _scaleThumbs forces a sync layout (frame.offsetWidth) then writes
      // N transforms. During a resize drag this runs per-pointermove;
      // coalesce to one per frame.
      if (!this._scaleRaf) {
        this._scaleRaf = requestAnimationFrame(() => {
          this._scaleRaf = null;
          this._scaleThumbs();
        });
      }
    }

    /** @page must live in the document stylesheet — it's a no-op inside
     *  shadow DOM. Inject/update a single <head> style tag so the print
     *  sheet matches the design size and Save-as-PDF yields one slide per
     *  page with no margins. */
    _syncPrintPageRule() {
      const id = 'deck-stage-print-page';
      let tag = document.getElementById(id);
      if (!tag) {
        tag = document.createElement('style');
        tag.id = id;
        document.head.appendChild(tag);
      }
      tag.textContent = '@page { size: ' + this.designWidth + 'px ' + this.designHeight + 'px; margin: 0; } ' + '@media print { html, body { margin: 0 !important; padding: 0 !important; background: none !important; overflow: visible !important; height: auto !important; } ' + '* { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }';
    }
    _onSlotChange() {
      // Rail mutations (delete/move) already reconcile synchronously and
      // emit slidechange with reason 'api'; skip the async slotchange that
      // would otherwise re-broadcast with reason 'init'.
      if (this._squelchSlotChange) {
        this._squelchSlotChange = false;
        return;
      }
      this._collectSlides();
      this._restoreIndex();
      this._applyIndex({
        showOverlay: false,
        broadcast: true,
        reason: 'init'
      });
      this._fit();
    }
    _collectSlides() {
      const assigned = this._slot.assignedElements({
        flatten: true
      });
      this._slides = assigned.filter(el => {
        // Skip template/style/script nodes even if someone slots them.
        const tag = el.tagName;
        return tag !== 'TEMPLATE' && tag !== 'SCRIPT' && tag !== 'STYLE';
      });
      this._slideSet = new Set(this._slides);
      this._slides.forEach((slide, i) => {
        const n = i + 1;
        // Determine a label for comment flow: prefer explicit data-label,
        // then an existing data-screen-label, then first heading, else "Slide".
        let label = slide.getAttribute('data-label');
        if (!label) {
          const existing = slide.getAttribute('data-screen-label');
          if (existing) {
            // Strip any leading number the author may have included.
            label = existing.replace(/^\s*\d+\s*/, '').trim() || existing;
          }
        }
        if (!label) {
          const h = slide.querySelector('h1, h2, h3, [data-title]');
          if (h) label = (h.textContent || '').trim().slice(0, 40);
        }
        if (!label) label = 'Slide';
        slide.setAttribute('data-screen-label', `${pad2(n)} ${label}`);

        // Validation attribute for comment flow / auto-checks.
        if (!slide.hasAttribute('data-om-validate')) {
          slide.setAttribute('data-om-validate', VALIDATE_ATTR);
        }
        slide.setAttribute('data-deck-slide', String(i));
      });
      if (this._totalEl) this._totalEl.textContent = String(this._slides.length || 1);
      if (this._index >= this._slides.length) this._index = Math.max(0, this._slides.length - 1);
      this._markLastVisible();
      this._renderRail();
    }

    /** Tag the last non-skipped slide so print CSS can drop its
     *  break-after (see the @media print comment above — :last-child
     *  alone matches a hidden skipped slide). */
    _markLastVisible() {
      let last = null;
      this._slides.forEach(s => {
        s.removeAttribute('data-deck-last-visible');
        if (!s.hasAttribute('data-deck-skip')) last = s;
      });
      if (last) last.setAttribute('data-deck-last-visible', '');
    }
    _loadNotes() {
      const tag = document.getElementById('speaker-notes');
      if (!tag) {
        this._notes = [];
        return;
      }
      try {
        const parsed = JSON.parse(tag.textContent || '[]');
        if (Array.isArray(parsed)) this._notes = parsed;
      } catch (e) {
        console.warn('[deck-stage] Failed to parse #speaker-notes JSON:', e);
        this._notes = [];
      }
    }
    _restoreIndex() {
      // The host's ?slide= param is delivered as a #<int> hash (1-indexed) on
      // the iframe src. No hash → slide 1; the deck itself keeps no position
      // state across loads.
      const h = (this._startHash || location.hash || '').match(/^#(\d+)$/);
      if (h) {
        const n = parseInt(h[1], 10) - 1;
        if (n >= 0 && n < this._slides.length) this._index = n;
      }
    }
    _applyIndex({
      showOverlay = true,
      broadcast = true,
      reason = 'init'
    } = {}) {
      if (!this._slides.length) return;
      const prev = this._prevIndex == null ? -1 : this._prevIndex;
      const curr = this._index;
      if (reason !== 'init') this._startHash = '';
      // Keep the iframe's own hash in sync so an in-iframe location.reload()
      // (reload banner path in viewer-handle.ts) lands on the current slide,
      // not the stale deep-link hash from initial load.
      // Written in full: with a <base>, a bare '#3' would mean the base address, and the browser refuses it.
      try {
        history.replaceState(null, '', location.href.split('#')[0] + '#' + (curr + 1));
      } catch (e) {}
      this._slides.forEach((s, i) => {
        if (i === curr) s.setAttribute('data-deck-active', '');else s.removeAttribute('data-deck-active');
      });
      if (this._countEl) this._countEl.textContent = String(curr + 1);
      // Follow-scroll on every navigation (init deep-link, keyboard, click,
      // tap, external goTo) — the only time we *don't* want the rail to
      // track current is after a rail-internal mutation, where _renderRail
      // has already restored the user's scroll position and yanking back to
      // current would undo it.
      this._syncRail(reason !== 'mutation');
      if (broadcast) {
        // (1) Legacy: host-window postMessage for speaker-notes renderers.
        try {
          window.postMessage({
            slideIndexChanged: curr,
            deckTotal: this._slides.length,
            deckSkipped: this._skippedIndices()
          }, '*');
        } catch (e) {}

        // (2) In-page CustomEvent on the <deck-stage> element itself.
        //     Bubbles and composes out of shadow DOM so slide code can listen:
        //       document.querySelector('deck-stage').addEventListener('slidechange', e => {
        //         e.detail.index, e.detail.previousIndex, e.detail.total, e.detail.slide, e.detail.reason
        //       });
        const detail = {
          index: curr,
          previousIndex: prev,
          total: this._slides.length,
          slide: this._slides[curr] || null,
          previousSlide: prev >= 0 ? this._slides[prev] || null : null,
          reason: reason // 'init' | 'keyboard' | 'click' | 'tap' | 'api'
        };
        this.dispatchEvent(new CustomEvent('slidechange', {
          detail,
          bubbles: true,
          composed: true
        }));
      }
      this._prevIndex = curr;
      if (showOverlay) this._flashOverlay();
    }
    _flashOverlay() {
      // Host posts __omelette_presenting while in fullscreen/tab presentation
      // mode — suppress the nav footer entirely (both hover and slide-change
      // flash) so the audience sees clean slides.
      if (!this._overlay || this._presenting) return;
      this._overlay.setAttribute('data-visible', '');
      if (this._hideTimer) clearTimeout(this._hideTimer);
      this._hideTimer = setTimeout(() => {
        this._overlay.removeAttribute('data-visible');
      }, OVERLAY_HIDE_MS);
    }
    _railWidth() {
      // State-based, no offsetWidth: the first _fit() can run before the
      // rail has had layout on some load paths, and a 0 there paints the
      // slide full-width for one frame before the post-slotchange _fit()
      // corrects it.
      if (!this._railEnabled || !this._railVisible || this.hasAttribute('no-rail') || this.hasAttribute('noscale') || this._presenting) return 0;
      return this._railPx || 0;
    }
    _fit() {
      if (!this._canvas) return;
      const stage = this._canvas.parentElement;
      // PPTX export sets noscale so the DOM capture sees authored-size
      // geometry — the scaled canvas is in shadow DOM, so the exporter's
      // resetTransformSelector can't reach .canvas.style.transform directly.
      if (this.hasAttribute('noscale')) {
        this._canvas.style.transform = 'none';
        if (stage) stage.style.left = '0';
        if (this._overlay) this._overlay.style.marginLeft = '0';
        if (this._tapzones) this._tapzones.style.left = '0';
        return;
      }
      const rw = this._railWidth();
      if (stage) stage.style.left = rw + 'px';
      // Overlay is centred on the viewport via left:50% + translate(-50%);
      // marginLeft shifts the centre by rw/2 so it lands in the middle of
      // the [rw, innerWidth] stage region. Tapzones just inset from rw.
      if (this._overlay) this._overlay.style.marginLeft = rw / 2 + 'px';
      if (this._tapzones) this._tapzones.style.left = rw + 'px';
      const vw = window.innerWidth - rw;
      const vh = window.innerHeight;
      const s = Math.min(vw / this.designWidth, vh / this.designHeight);
      this._canvas.style.transform = `scale(${s})`;
    }
    _onResize() {
      this._fit();
    }
    _onMouseMove() {
      // Keep overlay visible while mouse moves; hide after idle.
      this._flashOverlay();
    }
    _onMessage(e) {
      const d = e.data;
      if (d && typeof d.__omelette_presenting === 'boolean') {
        this._presenting = d.__omelette_presenting;
        if (this._presenting && this._overlay) {
          this._overlay.removeAttribute('data-visible');
          if (this._hideTimer) clearTimeout(this._hideTimer);
        }
        this._syncRailHidden();
        this._closeMenu();
        this._closeConfirm();
        this._fit();
        this._scaleThumbs();
      }
      // Per-viewer show/hide, driven by the TweaksPanel's auto-injected
      // "Thumbnail rail" toggle (or any author script). Independent of
      // whether the Tweaks panel itself is open — closing the panel
      // doesn't change rail visibility. Persists alongside rail width.
      if (d && d.type === '__deck_rail_visible' && typeof d.on === 'boolean') {
        if (d.on === this._railVisible) return;
        this._railVisible = d.on;
        try {
          localStorage.setItem('deck-stage.railVisible', d.on ? '1' : '0');
        } catch (e) {}
        // Arm the transition, commit it, then flip state — otherwise the
        // browser coalesces both writes and nothing animates on show.
        this.setAttribute('data-rail-anim', '');
        void (this._rail && this._rail.offsetHeight);
        this._syncRailHidden();
        this._fit();
        this._scaleThumbs();
        clearTimeout(this._railAnimTimer);
        this._railAnimTimer = setTimeout(() => this.removeAttribute('data-rail-anim'), 220);
      }
      if (d && d.type === '__omelette_rail_enabled') this._enableRail();
    }
    _syncRailHidden() {
      if (!this._rail) return;
      // data-presenting is the hard hide (display:none) for flag-off and
      // presentation mode — instant, no transition. data-user-hidden is
      // the soft hide (translateX(-100%)) for the viewer's rail toggle,
      // so show/hide slides under :host([data-rail-anim]).
      const hard = !this._railEnabled || this._presenting;
      if (hard) this._rail.setAttribute('data-presenting', '');else this._rail.removeAttribute('data-presenting');
      if (!this._railVisible) this._rail.setAttribute('data-user-hidden', '');else this._rail.removeAttribute('data-user-hidden');
      // translateX hide leaves thumbs (tabIndex=0) in the tab order —
      // inert keeps them unfocusable while the rail is off-screen.
      this._rail.inert = hard || !this._railVisible;
    }
    _onTapBack(e) {
      e.preventDefault();
      this._advance(-1, 'tap');
    }
    _onTapForward(e) {
      e.preventDefault();
      this._advance(1, 'tap');
    }
    _onKey(e) {
      // Ignore when the user is typing.
      const t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      // Confirm dialog swallows nav keys while open; Escape cancels. Enter
      // is left to the focused button's native activation so Tab→Cancel
      // →Enter activates Cancel, not the window-level confirm path.
      if (this._confirm && this._confirm.hasAttribute('data-open')) {
        if (e.key === 'Escape') {
          this._closeConfirm();
          e.preventDefault();
        }
        return;
      }
      if (e.key === 'Escape' && this._menu && this._menu.hasAttribute('data-open')) {
        this._closeMenu();
        e.preventDefault();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key;
      let handled = true;
      if (key === 'ArrowRight' || key === 'PageDown' || key === ' ' || key === 'Spacebar') {
        this._advance(1, 'keyboard');
      } else if (key === 'ArrowLeft' || key === 'PageUp') {
        this._advance(-1, 'keyboard');
      } else if (key === 'Home') {
        this._go(0, 'keyboard');
      } else if (key === 'End') {
        this._go(this._slides.length - 1, 'keyboard');
      } else if (key === 'r' || key === 'R') {
        this._go(0, 'keyboard');
      } else if (/^[0-9]$/.test(key)) {
        // 1..9 jump to that slide; 0 jumps to 10.
        const n = key === '0' ? 9 : parseInt(key, 10) - 1;
        if (n < this._slides.length) this._go(n, 'keyboard');
      } else {
        handled = false;
      }
      if (handled) {
        e.preventDefault();
        this._flashOverlay();
      }
    }
    _go(i, reason = 'api') {
      if (!this._slides.length) return;
      const clamped = Math.max(0, Math.min(this._slides.length - 1, i));
      if (clamped === this._index) {
        this._flashOverlay();
        return;
      }
      this._index = clamped;
      this._applyIndex({
        showOverlay: true,
        broadcast: true,
        reason
      });
    }

    /** Step forward/back skipping any slide marked data-deck-skip. Falls
     *  back to _go's clamp-at-ends behaviour (flash overlay) when there's
     *  nothing further in that direction. */
    _advance(dir, reason) {
      if (!this._slides.length) return;
      let i = this._index + dir;
      while (i >= 0 && i < this._slides.length && this._slides[i].hasAttribute('data-deck-skip')) {
        i += dir;
      }
      if (i < 0 || i >= this._slides.length) {
        this._flashOverlay();
        return;
      }
      this._go(i, reason);
    }

    // ── Thumbnail rail ────────────────────────────────────────────────────
    //
    // Thumbs are keyed by slide element and reused across _renderRail()
    // calls, so a reorder/delete is an O(changed) DOM shuffle instead of an
    // O(N) teardown-and-re-clone. Each thumb starts as a lightweight shell
    // (num + empty frame); the clone is materialized lazily by an
    // IntersectionObserver when the frame scrolls into (or near) view, so
    // only visible-ish slides pay the clone + image-decode cost.

    _renderRail() {
      if (!this._rail || !this._railEnabled) {
        this._thumbs = [];
        return;
      }
      // FLIP: record each *materialized* thumb's top before the reconcile.
      // Off-screen (non-materialized) thumbs don't need the animation and
      // skipping their getBoundingClientRect saves a forced layout per
      // off-screen thumb on large decks.
      const prevTops = new Map();
      (this._thumbs || []).forEach(({
        thumb,
        slide,
        host
      }) => {
        if (host) prevTops.set(slide, thumb.getBoundingClientRect().top);
      });
      const st = this._rail.scrollTop;

      // Reconcile: reuse thumbs that already exist for a slide, create
      // shells for new slides, drop thumbs for removed slides.
      const bySlide = new Map();
      (this._thumbs || []).forEach(t => bySlide.set(t.slide, t));
      const next = [];
      this._slides.forEach(slide => {
        let t = bySlide.get(slide);
        if (t) bySlide.delete(slide);else t = this._makeThumb(slide);
        next.push(t);
      });
      // Orphans — slides removed since last render.
      bySlide.forEach(t => {
        if (this._railObserver) this._railObserver.unobserve(t.frame);
        t.thumb.remove();
      });
      // Put thumbs into document order to match _slides. insertBefore on
      // an already-correctly-placed node is a no-op, so this is cheap
      // when nothing moved.
      next.forEach((t, i) => {
        const want = t.thumb;
        const at = this._rail.children[i];
        if (at !== want) this._rail.insertBefore(want, at || null);
        t.i = i;
        t.num.textContent = String(i + 1);
        if (t.slide.hasAttribute('data-deck-skip')) t.thumb.setAttribute('data-skip', '');else t.thumb.removeAttribute('data-skip');
      });
      this._thumbs = next;
      this._rail.scrollTop = st;
      if (prevTops.size) {
        const moved = [];
        this._thumbs.forEach(({
          thumb,
          slide
        }) => {
          const old = prevTops.get(slide);
          if (old == null) return;
          const dy = old - thumb.getBoundingClientRect().top;
          if (Math.abs(dy) < 1) return;
          thumb.style.transition = 'none';
          thumb.style.transform = `translateY(${dy}px)`;
          moved.push(thumb);
        });
        if (moved.length) {
          // Commit the inverted positions before flipping the transition
          // on — otherwise the browser coalesces both style writes and
          // nothing animates.
          void this._rail.offsetHeight;
          moved.forEach(t => {
            t.style.transition = 'transform 180ms cubic-bezier(.2,.7,.3,1)';
            t.style.transform = '';
          });
          setTimeout(() => moved.forEach(t => {
            t.style.transition = '';
          }), 220);
        }
      }
      requestAnimationFrame(() => this._scaleThumbs());
      this._syncRail(false);
    }

    /** Create a lightweight thumb shell for one slide. The clone is
     *  materialized later by the IntersectionObserver. Event handlers
     *  look up the thumb's *current* index (via _thumbs.indexOf) so the
     *  same element can be reused across reorders. */
    _makeThumb(slide) {
      const thumb = document.createElement('div');
      thumb.className = 'thumb';
      thumb.tabIndex = 0;
      const num = document.createElement('div');
      num.className = 'num';
      const frame = document.createElement('div');
      frame.className = 'frame';
      thumb.append(num, frame);
      const entry = {
        thumb,
        num,
        frame,
        slide,
        clone: null,
        host: null,
        i: -1
      };
      // entry.i is refreshed on every _renderRail reconcile pass, so
      // handlers read the thumb's current position without an O(N) scan.
      const idx = () => entry.i;
      thumb.addEventListener('click', () => this._go(idx(), 'click'));
      // ↑/↓ step through the rail when a thumb has focus. _go clamps at the
      // ends and _applyIndex→_syncRail scrolls the new current thumb into
      // view; we move focus to it (preventScroll — _syncRail already
      // scrolled) so a held key walks the whole list. stopPropagation keeps
      // this out of the window-level _onKey nav handler.
      thumb.addEventListener('keydown', e => {
        if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        e.preventDefault();
        e.stopPropagation();
        this._go(idx() + (e.key === 'ArrowDown' ? 1 : -1), 'keyboard');
        const cur = this._thumbs && this._thumbs[this._index];
        if (cur) cur.thumb.focus({
          preventScroll: true
        });
      });
      thumb.addEventListener('contextmenu', e => {
        e.preventDefault();
        this._openMenu(idx(), e.clientX, e.clientY);
      });
      thumb.draggable = true;
      thumb.addEventListener('dragstart', e => {
        this._dragFrom = idx();
        thumb.setAttribute('data-dragging', '');
        e.dataTransfer.effectAllowed = 'move';
        try {
          e.dataTransfer.setData('text/plain', String(this._dragFrom));
        } catch (err) {}
      });
      thumb.addEventListener('dragend', () => {
        thumb.removeAttribute('data-dragging');
        this._clearDrop();
        this._dragFrom = null;
      });
      thumb.addEventListener('dragover', e => {
        if (this._dragFrom == null) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        const r = thumb.getBoundingClientRect();
        this._setDrop(idx(), e.clientY < r.top + r.height / 2 ? 'before' : 'after');
      });
      thumb.addEventListener('drop', e => {
        if (this._dragFrom == null) return;
        e.preventDefault();
        const i = idx();
        const r = thumb.getBoundingClientRect();
        let to = e.clientY >= r.top + r.height / 2 ? i + 1 : i;
        if (this._dragFrom < to) to--;
        const from = this._dragFrom;
        this._clearDrop();
        this._dragFrom = null;
        if (to !== from) this._moveSlide(from, to);
      });
      if (this._railObserver) this._railObserver.observe(frame);
      frame.__deckThumb = entry;
      return entry;
    }

    /** Lazily build the clone for a thumb that has scrolled into view. */
    _materialize(entry) {
      if (entry.host) return;
      const dw = this.designWidth,
        dh = this.designHeight;
      let clone = entry.slide.cloneNode(true);
      clone.removeAttribute('id');
      clone.removeAttribute('data-deck-active');
      clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
      // Neuter heavy media; replace <video> with its poster so the box
      // keeps a visual. <iframe>/<audio> become empty placeholders.
      clone.querySelectorAll('iframe, audio, object, embed').forEach(el => {
        el.removeAttribute('src');
        el.removeAttribute('srcdoc');
        el.removeAttribute('data');
        el.innerHTML = '';
      });
      clone.querySelectorAll('video').forEach(el => {
        if (!el.poster) {
          el.removeAttribute('src');
          el.innerHTML = '';
          return;
        }
        const img = document.createElement('img');
        img.src = el.poster;
        img.alt = '';
        img.style.cssText = el.style.cssText + ';object-fit:cover;width:100%;height:100%;';
        img.className = el.className;
        el.replaceWith(img);
      });
      // Images: defer decode and let the browser pick the smallest
      // srcset candidate for the ~140px thumb. Same-URL clones reuse the
      // slide's decoded bitmap (URL-keyed cache), so the remaining cost
      // is paint/composite — lazy+async keeps that off the main thread.
      clone.querySelectorAll('img').forEach(el => {
        el.loading = 'lazy';
        el.decoding = 'async';
        if (el.srcset) el.sizes = (this._railPx || 188) + 'px';
      });
      // Custom elements inside the slide would have their
      // connectedCallback fire when the clone is appended. Replace them
      // with inert boxes so a component-heavy deck doesn't run N copies
      // of each component's mount logic in the rail. Children are
      // preserved so layout-wrapper elements (<my-column><h2>…</h2>)
      // still show their authored content; the querySelectorAll NodeList
      // is static, so nested custom elements in the moved subtree are
      // still visited on later iterations.
      const neuter = el => {
        const box = document.createElement('div');
        box.style.cssText = (el.getAttribute('style') || '') + ';background:rgba(0,0,0,0.06);border:1px dashed rgba(0,0,0,0.15);';
        box.className = el.className;
        // Preserve theming/i18n hooks so [data-*] / :lang() / [dir]
        // descendant selectors still match the neutered root.
        for (const a of el.attributes) {
          const n = a.name;
          if (n.startsWith('data-') || n.startsWith('aria-') || n === 'lang' || n === 'dir' || n === 'role' || n === 'title') {
            box.setAttribute(n, a.value);
          }
        }
        while (el.firstChild) box.appendChild(el.firstChild);
        return box;
      };
      // querySelectorAll('*') returns descendants only — a custom-element
      // slide root (<my-slide>…</my-slide>) would slip through and upgrade
      // on append. Swap the root first.
      if (clone.tagName.includes('-')) clone = neuter(clone);
      clone.querySelectorAll('*').forEach(el => {
        if (el.tagName.includes('-')) el.replaceWith(neuter(el));
      });
      clone.style.cssText += ';position:absolute;top:0;left:0;transform-origin:0 0;' + 'pointer-events:none;width:' + dw + 'px;height:' + dh + 'px;' + 'box-sizing:border-box;overflow:hidden;visibility:visible;opacity:1;';
      const host = document.createElement('div');
      host.style.cssText = 'position:absolute;inset:0;';
      this._syncThumbHostAttrs(host);
      const sr = host.attachShadow({
        mode: 'open'
      });
      if (this._adoptedSheet) sr.adoptedStyleSheets = [this._adoptedSheet];else {
        const st = document.createElement('style');
        st.textContent = this._authorCss || '';
        sr.appendChild(st);
      }
      sr.appendChild(clone);
      entry.frame.appendChild(host);
      entry.host = host;
      entry.clone = clone;
      if (this._thumbScale) clone.style.transform = 'scale(' + this._thumbScale + ')';
      // Once materialized the IO callback is a no-op early-return —
      // unobserve so scroll doesn't keep firing it.
      if (this._railObserver) this._railObserver.unobserve(entry.frame);
    }

    /** Re-clone a single thumb (live-update path). No-op if the thumb
     *  hasn't been materialized yet — it'll pick up current content when
     *  it scrolls into view. */
    _refreshThumb(slide) {
      const entry = (this._thumbs || []).find(t => t.slide === slide);
      if (!entry || !entry.host) return;
      entry.host.remove();
      entry.host = entry.clone = null;
      this._materialize(entry);
    }
    _scaleThumbs() {
      if (!this._thumbs || !this._thumbs.length) return;
      // Every frame is the same width; if it reads 0 the rail is
      // display:none (noscale / no-rail / presenting / print) — leave the
      // clones as-is and re-run when the rail is revealed.
      const fw = this._thumbs[0].frame.offsetWidth;
      if (!fw) return;
      this._thumbScale = fw / this.designWidth;
      this._thumbs.forEach(({
        clone
      }) => {
        if (clone) clone.style.transform = 'scale(' + this._thumbScale + ')';
      });
    }
    _setDrop(i, where) {
      // dragover fires at pointer-event rate; touch only the previous
      // and new target rather than sweeping all N thumbs.
      const t = this._thumbs && this._thumbs[i];
      if (this._dropOn && this._dropOn !== t) {
        this._dropOn.thumb.removeAttribute('data-drop');
      }
      if (t) t.thumb.setAttribute('data-drop', where);
      this._dropOn = t || null;
    }
    _clearDrop() {
      if (this._dropOn) this._dropOn.thumb.removeAttribute('data-drop');
      this._dropOn = null;
    }
    _syncRail(follow) {
      if (!this._thumbs) return;
      this._thumbs.forEach(({
        thumb
      }, i) => {
        if (i === this._index) {
          thumb.setAttribute('data-current', '');
          if (follow && typeof thumb.scrollIntoView === 'function') {
            thumb.scrollIntoView({
              block: 'nearest'
            });
          }
        } else {
          thumb.removeAttribute('data-current');
        }
      });
    }
    _openMenu(i, x, y) {
      if (!this._menu) return;
      this._menuIndex = i;
      const slide = this._slides[i];
      const skip = slide && slide.hasAttribute('data-deck-skip');
      this._menu.querySelector('[data-act="skip"]').textContent = skip ? 'Unskip slide' : 'Skip slide';
      this._menu.querySelector('[data-act="up"]').disabled = i <= 0;
      this._menu.querySelector('[data-act="down"]').disabled = i >= this._slides.length - 1;
      this._menu.querySelector('[data-act="delete"]').disabled = this._slides.length <= 1;
      // Place, then clamp to viewport after it's measurable.
      this._menu.style.left = x + 'px';
      this._menu.style.top = y + 'px';
      this._menu.setAttribute('data-open', '');
      const r = this._menu.getBoundingClientRect();
      const nx = Math.min(x, window.innerWidth - r.width - 4);
      const ny = Math.min(y, window.innerHeight - r.height - 4);
      this._menu.style.left = Math.max(4, nx) + 'px';
      this._menu.style.top = Math.max(4, ny) + 'px';
    }
    _closeMenu() {
      if (this._menu) this._menu.removeAttribute('data-open');
      this._menuIndex = -1;
    }
    _openConfirm(i) {
      if (!this._confirm) return;
      this._confirmIndex = i;
      this._confirm.querySelector('.title').textContent = 'Delete slide ' + (i + 1) + '?';
      this._confirm.setAttribute('data-open', '');
      const btn = this._confirm.querySelector('.danger');
      if (btn && btn.focus) btn.focus();
    }
    _closeConfirm() {
      if (this._confirm) this._confirm.removeAttribute('data-open');
      this._confirmIndex = -1;
    }
    _emitDeckChange(detail) {
      this.dispatchEvent(new CustomEvent('deckchange', {
        detail,
        bubbles: true,
        composed: true
      }));
    }
    _deleteSlide(i) {
      const slide = this._slides[i];
      if (!slide || this._slides.length <= 1) return;
      const wasCurrent = i === this._index;
      if (i < this._index || wasCurrent && i === this._slides.length - 1) this._index--;
      this._squelchSlotChange = true;
      slide.remove();
      this._emitDeckChange({
        action: 'delete',
        from: i,
        slide
      });
      this._collectSlides();
      this._applyIndex({
        showOverlay: true,
        broadcast: true,
        reason: 'mutation'
      });
    }
    _toggleSkip(i) {
      const slide = this._slides[i];
      if (!slide) return;
      const on = !slide.hasAttribute('data-deck-skip');
      if (on) slide.setAttribute('data-deck-skip', '');else slide.removeAttribute('data-deck-skip');
      if (this._thumbs && this._thumbs[i]) {
        if (on) this._thumbs[i].thumb.setAttribute('data-skip', '');else this._thumbs[i].thumb.removeAttribute('data-skip');
      }
      this._markLastVisible();
      this._emitDeckChange({
        action: on ? 'skip' : 'unskip',
        from: i,
        slide
      });
      // Re-broadcast so the presenter popup's prev/next thumbnails re-pick
      // the nearest non-skipped slide without waiting for a nav event.
      try {
        window.postMessage({
          slideIndexChanged: this._index,
          deckTotal: this._slides.length,
          deckSkipped: this._skippedIndices()
        }, '*');
      } catch (e) {}
    }
    _skippedIndices() {
      const out = [];
      for (let i = 0; i < this._slides.length; i++) {
        if (this._slides[i].hasAttribute('data-deck-skip')) out.push(i);
      }
      return out;
    }
    _moveSlide(i, j) {
      if (j < 0 || j >= this._slides.length || j === i) return;
      const slide = this._slides[i];
      const ref = j < i ? this._slides[j] : this._slides[j].nextSibling;
      // Track the active slide across the reorder so the same content
      // stays on screen.
      const cur = this._index;
      if (cur === i) this._index = j;else if (i < cur && j >= cur) this._index = cur - 1;else if (i > cur && j <= cur) this._index = cur + 1;
      this._squelchSlotChange = true;
      this.insertBefore(slide, ref);
      this._emitDeckChange({
        action: 'move',
        from: i,
        to: j,
        slide
      });
      this._collectSlides();
      this._applyIndex({
        showOverlay: false,
        broadcast: true,
        reason: 'mutation'
      });
    }

    // Public API ------------------------------------------------------------

    /** Current slide index (0-based). */
    get index() {
      return this._index;
    }
    /** Total slide count. */
    get length() {
      return this._slides.length;
    }
    /** Programmatically navigate. */
    goTo(i) {
      this._go(i, 'api');
    }
    next() {
      this._advance(1, 'api');
    }
    prev() {
      this._advance(-1, 'api');
    }
    reset() {
      this._go(0, 'api');
    }
  }
  if (!customElements.get('deck-stage')) {
    customElements.define('deck-stage', DeckStage);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "slides/deck-stage.js", error: String((e && e.message) || e) }); }

// slides/image-slot.js
try { (() => {
/**
 * <image-slot> — user-fillable image placeholder.
 *
 * Drop this into a deck, mockup, or page wherever you want the user to
 * supply an image. You control the slot's shape and size; the user fills it
 * by dragging an image file onto it (or clicking to browse). The dropped
 * image persists across reloads via a .image-slots.state.json sidecar —
 * same read-via-fetch / write-via-window.omelette pattern as
 * design_canvas.jsx, so the filled slot shows on share links, downloaded
 * zips, and PPTX export. Outside the omelette runtime the slot is read-only.
 *
 * The host bridge only allows sidecar writes at the project root, so the
 * HTML that uses this component is assumed to live at the project root too
 * (same constraint as design_canvas.jsx).
 *
 * Attributes:
 *   id           Persistence key. REQUIRED for the drop to survive reload —
 *                every slot on the page needs a distinct id.
 *   shape        'rect' | 'rounded' | 'circle' | 'pill'   (default 'rounded')
 *                'circle' applies 50% border-radius; on a non-square slot
 *                that's an ellipse — set equal width and height for a true
 *                circle.
 *   radius       Corner radius in px for 'rounded'.       (default 12)
 *   mask         Any CSS clip-path value. Overrides `shape` — use this for
 *                hexagons, blobs, arbitrary polygons.
 *   fit          object-fit: cover | contain | fill.       (default 'cover')
 *                With cover (the default) double-clicking the filled slot
 *                enters a reframe mode: the whole image spills past the mask
 *                (translucent outside, opaque inside), drag to reposition,
 *                corner-drag to scale. The crop persists alongside the image
 *                in the sidecar. contain/fill stay static.
 *   position     object-position for fit=contain|fill.     (default '50% 50%')
 *   placeholder  Empty-state caption.                      (default 'Drop an image')
 *   src          Optional initial/fallback image URL. A user drop overrides
 *                it; clearing the drop reveals src again.
 *
 * Size and layout come from ordinary CSS on the element — width/height
 * inline or from a parent grid — so it composes with any layout.
 *
 * Usage:
 *   <script src="image-slot.js"></script>
 *   <image-slot id="hero"   style="width:800px;height:450px" shape="rounded" radius="20"
 *               placeholder="Drop a hero image"></image-slot>
 *   <image-slot id="avatar" style="width:120px;height:120px" shape="circle"></image-slot>
 *   <image-slot id="kite"   style="width:300px;height:300px"
 *               mask="polygon(50% 0, 100% 50%, 50% 100%, 0 50%)"></image-slot>
 */

(() => {
  const STATE_FILE = '.image-slots.state.json';
  // 2× a ~600px slot in a 1920-wide deck — retina-sharp without making the
  // sidecar enormous. A 1200px WebP at q=0.85 is ~150-300KB.
  const MAX_DIM = 1200;
  // Raster formats only. SVG is excluded (can carry script; createImageBitmap
  // on SVG blobs is inconsistent). GIF is excluded because the canvas
  // re-encode keeps only the first frame, so an animated GIF would silently
  // go still — better to reject than surprise.
  const ACCEPT = ['image/png', 'image/jpeg', 'image/webp', 'image/avif'];

  // ── Shared sidecar store ────────────────────────────────────────────────
  // One fetch + immediate write-on-change for every <image-slot> on the
  // page. Reads via fetch() so viewing works anywhere the HTML and sidecar
  // are served together; writes go through window.omelette.writeFile, which
  // the host allowlists to *.state.json basenames only.
  const subs = new Set();
  let slots = {};
  // ids explicitly cleared before the sidecar fetch resolved — otherwise
  // the merge below can't tell "never set" from "just deleted" and would
  // resurrect the sidecar's stale value.
  const tombstones = new Set();
  let loaded = false;
  let loadP = null;
  function load() {
    if (loadP) return loadP;
    loadP = fetch(STATE_FILE).then(r => r.ok ? r.json() : null).then(j => {
      // Merge: sidecar loses to any in-memory change that raced ahead of
      // the fetch (drop or clear) so neither is clobbered by hydration.
      if (j && typeof j === 'object') {
        const merged = Object.assign({}, j, slots);
        // A framing-only write that raced ahead of hydration must not
        // drop a user image that's only on disk — inherit u from the
        // sidecar for any in-memory entry that lacks one.
        for (const k in slots) {
          if (merged[k] && !merged[k].u && j[k]) {
            merged[k].u = typeof j[k] === 'string' ? j[k] : j[k].u;
          }
        }
        for (const id of tombstones) delete merged[id];
        slots = merged;
      }
      tombstones.clear();
    }).catch(() => {}).then(() => {
      loaded = true;
      subs.forEach(fn => fn());
    });
    return loadP;
  }

  // Serialize writes so two near-simultaneous drops on different slots
  // can't reorder at the backend and leave the sidecar with only the
  // first. A save requested mid-flight just marks dirty and re-fires on
  // completion with the then-current slots.
  let saving = false;
  let saveDirty = false;
  function save() {
    if (saving) {
      saveDirty = true;
      return;
    }
    const w = window.omelette && window.omelette.writeFile;
    if (!w) return;
    saving = true;
    Promise.resolve(w(STATE_FILE, JSON.stringify(slots))).catch(() => {}).then(() => {
      saving = false;
      if (saveDirty) {
        saveDirty = false;
        save();
      }
    });
  }
  const S_MAX = 5;
  const clampS = s => Math.max(1, Math.min(S_MAX, s));

  // Normalize a stored slot value. Pre-reframe sidecars stored a bare
  // data-URL string; newer ones store {u, s, x, y}. Either shape is valid.
  function getSlot(id) {
    const v = slots[id];
    if (!v) return null;
    return typeof v === 'string' ? {
      u: v,
      s: 1,
      x: 0,
      y: 0
    } : v;
  }
  function setSlot(id, val) {
    if (!id) return;
    if (val) {
      slots[id] = val;
      tombstones.delete(id);
    } else {
      delete slots[id];
      if (!loaded) tombstones.add(id);
    }
    subs.forEach(fn => fn());
    // A drop is rare + high-value — write immediately so nav-away can't lose
    // it. Gate on the initial read so we don't overwrite a sidecar we haven't
    // merged yet; the merge in load() keeps this change once the read lands.
    if (loaded) save();else load().then(save);
  }

  // ── Image downscale ─────────────────────────────────────────────────────
  // Encode through a canvas so the sidecar carries resized bytes, not the
  // raw upload. Longest side is capped at 2× the slot's rendered width
  // (retina) and at MAX_DIM. WebP keeps alpha and is ~10× smaller than PNG
  // for photos, so there's no need for per-image format picking.
  async function toDataUrl(file, targetW) {
    const bitmap = await createImageBitmap(file);
    try {
      const cap = Math.min(MAX_DIM, Math.max(1, Math.round(targetW * 2)) || MAX_DIM);
      const scale = Math.min(1, cap / Math.max(bitmap.width, bitmap.height));
      const w = Math.max(1, Math.round(bitmap.width * scale));
      const h = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(bitmap, 0, 0, w, h);
      return canvas.toDataURL('image/webp', 0.85);
    } finally {
      bitmap.close && bitmap.close();
    }
  }

  // ── Custom element ──────────────────────────────────────────────────────
  const stylesheet = ':host{display:inline-block;position:relative;vertical-align:top;' + '  font:13px/1.3 system-ui,-apple-system,sans-serif;color:rgba(0,0,0,.55);width:240px;height:160px}' + '.frame{position:absolute;inset:0;overflow:hidden;background:rgba(0,0,0,.04)}' +
  // .frame img (clipped) and .spill (unclipped ghost + handles) share the
  // same left/top/width/height in frame-%, computed by _applyView(), so the
  // inside-mask crop and the outside-mask spill stay pixel-aligned.
  '.frame img{position:absolute;max-width:none;transform:translate(-50%,-50%);' + '  -webkit-user-drag:none;user-select:none;touch-action:none}' +
  // Reframe mode (double-click): the full image spills past the mask. The
  // spill layer is sized to the IMAGE bounds so its corners are where the
  // resize handles belong. The ghost <img> inside is translucent; the real
  // clipped <img> underneath shows the opaque in-mask crop.
  '.spill{position:absolute;transform:translate(-50%,-50%);display:none;z-index:1;' + '  cursor:grab;touch-action:none}' + ':host([data-panning]) .spill{cursor:grabbing}' + '.spill .ghost{position:absolute;inset:0;width:100%;height:100%;opacity:.35;' + '  pointer-events:none;-webkit-user-drag:none;user-select:none;' + '  box-shadow:0 0 0 1px rgba(0,0,0,.2),0 12px 32px rgba(0,0,0,.2)}' + '.spill .handle{position:absolute;width:12px;height:12px;border-radius:50%;' + '  background:#fff;box-shadow:0 0 0 1.5px #c96442,0 1px 3px rgba(0,0,0,.3);' + '  transform:translate(-50%,-50%)}' + '.spill .handle[data-c=nw]{left:0;top:0;cursor:nwse-resize}' + '.spill .handle[data-c=ne]{left:100%;top:0;cursor:nesw-resize}' + '.spill .handle[data-c=sw]{left:0;top:100%;cursor:nesw-resize}' + '.spill .handle[data-c=se]{left:100%;top:100%;cursor:nwse-resize}' + ':host([data-reframe]){z-index:10}' + ':host([data-reframe]) .spill{display:block}' + ':host([data-reframe]) .frame{box-shadow:0 0 0 2px #c96442}' + '.empty{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;' + '  justify-content:center;gap:6px;text-align:center;padding:12px;box-sizing:border-box;' + '  cursor:pointer;user-select:none}' + '.empty svg{opacity:.45}' + '.empty .cap{max-width:90%;font-weight:500;letter-spacing:.01em}' + '.empty .sub{font-size:11px}' + '.empty .sub u{text-underline-offset:2px;text-decoration-color:rgba(0,0,0,.25)}' + '.empty:hover .sub u{color:rgba(0,0,0,.75);text-decoration-color:currentColor}' + ':host([data-over]) .frame{outline:2px solid #c96442;outline-offset:-2px;' + '  background:rgba(201,100,66,.10)}' + '.ring{position:absolute;inset:0;pointer-events:none;border:1.5px dashed rgba(0,0,0,.25);' + '  transition:border-color .12s}' + ':host([data-over]) .ring{border-color:#c96442}' + ':host([data-filled]) .ring{display:none}' +
  // Controls sit BELOW the mask (top:100%), absolutely positioned so the
  // author-declared slot height is unaffected. The gap is padding, not a
  // top offset, so the hover target stays contiguous with the frame.
  '.ctl{position:absolute;top:100%;left:50%;transform:translateX(-50%);padding-top:8px;' + '  display:flex;gap:6px;opacity:0;pointer-events:none;transition:opacity .12s;z-index:2;' + '  white-space:nowrap}' + ':host([data-filled][data-editable]:hover) .ctl,:host([data-reframe]) .ctl' + '  {opacity:1;pointer-events:auto}' + '.ctl button{appearance:none;border:0;border-radius:6px;padding:5px 10px;cursor:pointer;' + '  background:rgba(0,0,0,.65);color:#fff;font:11px/1 system-ui,-apple-system,sans-serif;' + '  backdrop-filter:blur(6px)}' + '.ctl button:hover{background:rgba(0,0,0,.8)}' + '.err{position:absolute;left:8px;bottom:8px;right:8px;color:#b3261e;font-size:11px;' + '  background:rgba(255,255,255,.85);padding:4px 6px;border-radius:5px;pointer-events:none}';
  const icon = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' + 'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>' + '<path d="m21 15-5-5L5 21"/></svg>';
  class ImageSlot extends HTMLElement {
    static get observedAttributes() {
      return ['shape', 'radius', 'mask', 'fit', 'position', 'placeholder', 'src', 'id'];
    }
    constructor() {
      super();
      const root = this.attachShadow({
        mode: 'open'
      });
      // .spill and .ctl sit OUTSIDE .frame so overflow:hidden + border-radius
      // on the frame (circle, pill, rounded) can't clip them.
      root.innerHTML = '<style>' + stylesheet + '</style>' + '<div class="frame" part="frame">' + '  <img part="image" alt="" draggable="false" style="display:none">' + '  <div class="empty" part="empty">' + icon + '    <div class="cap"></div>' + '    <div class="sub">or <u>browse files</u></div></div>' + '  <div class="ring" part="ring"></div>' + '</div>' + '<div class="spill">' + '  <img class="ghost" alt="" draggable="false">' + '  <div class="handle" data-c="nw"></div><div class="handle" data-c="ne"></div>' + '  <div class="handle" data-c="sw"></div><div class="handle" data-c="se"></div>' + '</div>' + '<div class="ctl"><button data-act="replace" title="Replace image">Replace</button>' + '  <button data-act="clear" title="Remove image">Remove</button></div>' + '<input type="file" accept="' + ACCEPT.join(',') + '" hidden>';
      this._frame = root.querySelector('.frame');
      this._ring = root.querySelector('.ring');
      this._img = root.querySelector('.frame img');
      this._empty = root.querySelector('.empty');
      this._cap = root.querySelector('.cap');
      this._sub = root.querySelector('.sub');
      this._spill = root.querySelector('.spill');
      this._ghost = root.querySelector('.ghost');
      this._err = null;
      this._input = root.querySelector('input');
      this._depth = 0;
      this._gen = 0;
      this._view = {
        s: 1,
        x: 0,
        y: 0
      };
      this._subFn = () => this._render();
      // Shadow-DOM listeners live with the shadow DOM — bound once here so
      // disconnect/reconnect (e.g. React remount) doesn't stack handlers.
      this._empty.addEventListener('click', () => this._input.click());
      root.addEventListener('click', e => {
        const act = e.target && e.target.getAttribute && e.target.getAttribute('data-act');
        if (act === 'replace') {
          this._exitReframe(true);
          this._input.click();
        }
        if (act === 'clear') {
          this._exitReframe(false);
          this._gen++;
          this._local = null;
          if (this.id) setSlot(this.id, null);else this._render();
        }
      });
      this._input.addEventListener('change', () => {
        const f = this._input.files && this._input.files[0];
        if (f) this._ingest(f);
        this._input.value = '';
      });
      // naturalWidth/Height aren't known until load — re-apply so the cover
      // baseline is computed from real dimensions, not the 100%×100% fallback.
      this._img.addEventListener('load', () => this._applyView());
      // Gated on editable + fit=cover so share links and contain/fill slots
      // stay static.
      this.addEventListener('dblclick', e => {
        if (!this.hasAttribute('data-editable') || !this._reframes()) return;
        e.preventDefault();
        if (this.hasAttribute('data-reframe')) this._exitReframe(true);else this._enterReframe();
      });
      // Pan + resize both originate on the spill layer. A handle pointerdown
      // drives an aspect-locked resize anchored at the opposite corner; any
      // other pointerdown on the spill pans. Offsets are frame-% so a
      // reframed slot survives responsive resize / PPTX export.
      this._spill.addEventListener('pointerdown', e => {
        if (e.button !== 0 || !this.hasAttribute('data-reframe')) return;
        e.preventDefault();
        e.stopPropagation();
        this._spill.setPointerCapture(e.pointerId);
        const rect = this.getBoundingClientRect();
        const fw = rect.width || 1,
          fh = rect.height || 1;
        const corner = e.target.getAttribute && e.target.getAttribute('data-c');
        let move;
        if (corner) {
          // Resize about the OPPOSITE corner. Viewport-px throughout (rect
          // fw/fh, not clientWidth) so the math survives a transform:scale()
          // ancestor — deck_stage renders slides scaled-to-fit.
          const iw = this._img.naturalWidth || 1,
            ih = this._img.naturalHeight || 1;
          const base = Math.max(fw / iw, fh / ih);
          const sx = corner.includes('e') ? 1 : -1;
          const sy = corner.includes('s') ? 1 : -1;
          const s0 = this._view.s;
          const w0 = iw * base * s0,
            h0 = ih * base * s0;
          const cx0 = (50 + this._view.x) / 100 * fw;
          const cy0 = (50 + this._view.y) / 100 * fh;
          const ox = cx0 - sx * w0 / 2,
            oy = cy0 - sy * h0 / 2;
          const diag0 = Math.hypot(w0, h0);
          const ux = sx * w0 / diag0,
            uy = sy * h0 / diag0;
          move = ev => {
            const proj = (ev.clientX - rect.left - ox) * ux + (ev.clientY - rect.top - oy) * uy;
            const s = clampS(s0 * proj / diag0);
            const d = diag0 * s / s0;
            this._view.s = s;
            this._view.x = (ox + ux * d / 2) / fw * 100 - 50;
            this._view.y = (oy + uy * d / 2) / fh * 100 - 50;
            this._clampView();
            this._applyView();
          };
        } else {
          this.setAttribute('data-panning', '');
          const start = {
            px: e.clientX,
            py: e.clientY,
            x: this._view.x,
            y: this._view.y
          };
          move = ev => {
            this._view.x = start.x + (ev.clientX - start.px) / fw * 100;
            this._view.y = start.y + (ev.clientY - start.py) / fh * 100;
            this._clampView();
            this._applyView();
          };
        }
        const up = () => {
          try {
            this._spill.releasePointerCapture(e.pointerId);
          } catch {}
          this._spill.removeEventListener('pointermove', move);
          this._spill.removeEventListener('pointerup', up);
          this._spill.removeEventListener('pointercancel', up);
          this.removeAttribute('data-panning');
          this._dragUp = null;
        };
        // Stashed so _exitReframe (Escape / outside-click mid-drag) can
        // tear the capture + listeners down synchronously.
        this._dragUp = up;
        this._spill.addEventListener('pointermove', move);
        this._spill.addEventListener('pointerup', up);
        this._spill.addEventListener('pointercancel', up);
      });
      // Wheel zoom stays available inside reframe mode as a trackpad nicety —
      // zooms toward the cursor (offset' = cursor·(1-k) + offset·k).
      this.addEventListener('wheel', e => {
        if (!this.hasAttribute('data-reframe')) return;
        e.preventDefault();
        const r = this.getBoundingClientRect();
        const cx = (e.clientX - r.left) / r.width * 100 - 50;
        const cy = (e.clientY - r.top) / r.height * 100 - 50;
        const prev = this._view.s;
        const next = clampS(prev * Math.pow(1.0015, -e.deltaY));
        if (next === prev) return;
        const k = next / prev;
        this._view.s = next;
        this._view.x = cx * (1 - k) + this._view.x * k;
        this._view.y = cy * (1 - k) + this._view.y * k;
        this._clampView();
        this._applyView();
      }, {
        passive: false
      });
    }
    connectedCallback() {
      // Warn once per page — an id-less slot works for the session but
      // cannot persist, and two id-less slots would share nothing.
      if (!this.id && !ImageSlot._warned) {
        ImageSlot._warned = true;
        console.warn('<image-slot> without an id will not persist its dropped image.');
      }
      this.addEventListener('dragenter', this);
      this.addEventListener('dragover', this);
      this.addEventListener('dragleave', this);
      this.addEventListener('drop', this);
      subs.add(this._subFn);
      // width%/height% in _applyView encode the frame aspect at call time —
      // a host resize (responsive grid, pane divider) would stretch the
      // image until the next _render. Re-render on size change: _render()
      // re-seeds _view from stored before clamp/apply, so a shrink→grow
      // cycle round-trips instead of ratcheting x/y toward the narrower
      // frame's clamp range.
      this._ro = new ResizeObserver(() => this._render());
      this._ro.observe(this);
      load();
      this._render();
    }
    disconnectedCallback() {
      subs.delete(this._subFn);
      this.removeEventListener('dragenter', this);
      this.removeEventListener('dragover', this);
      this.removeEventListener('dragleave', this);
      this.removeEventListener('drop', this);
      if (this._ro) {
        this._ro.disconnect();
        this._ro = null;
      }
      this._exitReframe(false);
    }
    _enterReframe() {
      if (this.hasAttribute('data-reframe')) return;
      this.setAttribute('data-reframe', '');
      this._applyView();
      // Close on click outside (the spill handler stopPropagation()s so
      // in-image drags don't reach this) and on Escape. Listeners are held
      // on the instance so _exitReframe / disconnectedCallback can detach
      // exactly what was attached.
      this._outside = e => {
        if (e.composedPath && e.composedPath().includes(this)) return;
        this._exitReframe(true);
      };
      this._esc = e => {
        if (e.key === 'Escape') this._exitReframe(true);
      };
      document.addEventListener('pointerdown', this._outside, true);
      document.addEventListener('keydown', this._esc, true);
    }
    _exitReframe(commit) {
      if (!this.hasAttribute('data-reframe')) return;
      if (this._dragUp) this._dragUp();
      this.removeAttribute('data-reframe');
      this.removeAttribute('data-panning');
      if (this._outside) document.removeEventListener('pointerdown', this._outside, true);
      if (this._esc) document.removeEventListener('keydown', this._esc, true);
      this._outside = this._esc = null;
      if (commit) this._commitView();
    }
    attributeChangedCallback() {
      if (this.shadowRoot) this._render();
    }

    // handleEvent — one listener object for all four drag events keeps the
    // add/remove symmetric and the depth counter correct.
    handleEvent(e) {
      if (e.type === 'dragenter' || e.type === 'dragover') {
        // Without preventDefault the browser never fires 'drop'.
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
        if (e.type === 'dragenter') this._depth++;
        this.setAttribute('data-over', '');
      } else if (e.type === 'dragleave') {
        // dragenter/leave fire for every descendant crossing — count depth
        // so hovering the icon inside the empty state doesn't flicker.
        if (--this._depth <= 0) {
          this._depth = 0;
          this.removeAttribute('data-over');
        }
      } else if (e.type === 'drop') {
        e.preventDefault();
        e.stopPropagation();
        this._depth = 0;
        this.removeAttribute('data-over');
        const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (f) this._ingest(f);
      }
    }
    async _ingest(file) {
      this._setError(null);
      if (!file || ACCEPT.indexOf(file.type) < 0) {
        this._setError('Drop a PNG, JPEG, WebP, or AVIF image.');
        return;
      }
      // toDataUrl can take hundreds of ms on a large photo. A Clear or a
      // newer drop during that window would be clobbered when this await
      // resumes — bump + capture a generation so stale encodes bail.
      const gen = ++this._gen;
      try {
        const w = this.clientWidth || this.offsetWidth || MAX_DIM;
        const url = await toDataUrl(file, w);
        if (gen !== this._gen) return;
        // Only exit reframe once the new image is in hand — a rejected type
        // or decode failure leaves the in-progress crop untouched.
        this._exitReframe(false);
        const val = {
          u: url,
          s: 1,
          x: 0,
          y: 0
        };
        setSlot(this.id || '', val);
        // Keep a session-local copy for id-less slots so the drop still
        // shows, even though it cannot persist.
        if (!this.id) {
          this._local = val;
          this._render();
        }
      } catch (err) {
        if (gen !== this._gen) return;
        this._setError('Could not read that image.');
        console.warn('<image-slot> ingest failed:', err);
      }
    }
    _setError(msg) {
      if (this._err) {
        this._err.remove();
        this._err = null;
      }
      if (!msg) return;
      const d = document.createElement('div');
      d.className = 'err';
      d.textContent = msg;
      this.shadowRoot.appendChild(d);
      this._err = d;
      setTimeout(() => {
        if (this._err === d) {
          d.remove();
          this._err = null;
        }
      }, 3000);
    }

    // Reframing (pan/resize) is only meaningful for fit=cover — contain/fill
    // keep the old object-fit path and double-click is a no-op.
    _reframes() {
      return this.hasAttribute('data-filled') && (this.getAttribute('fit') || 'cover') === 'cover';
    }

    // Cover-baseline geometry, shared by clamp/apply/resize. Null until the
    // img has loaded (naturalWidth is 0 before that) or when the slot has no
    // layout box — ResizeObserver fires with a 0×0 rect under display:none,
    // and clamping against a degenerate 1×1 frame would silently pull the
    // stored pan toward zero.
    _geom() {
      const iw = this._img.naturalWidth,
        ih = this._img.naturalHeight;
      const fw = this.clientWidth,
        fh = this.clientHeight;
      if (!iw || !ih || !fw || !fh) return null;
      return {
        iw,
        ih,
        fw,
        fh,
        base: Math.max(fw / iw, fh / ih)
      };
    }
    _clampView() {
      // Pan range on each axis is half the overflow past the frame edge.
      const g = this._geom();
      if (!g) return;
      const mx = Math.max(0, (g.iw * g.base * this._view.s / g.fw - 1) * 50);
      const my = Math.max(0, (g.ih * g.base * this._view.s / g.fh - 1) * 50);
      this._view.x = Math.max(-mx, Math.min(mx, this._view.x));
      this._view.y = Math.max(-my, Math.min(my, this._view.y));
    }
    _applyView() {
      const g = this._geom();
      const fit = this.getAttribute('fit') || 'cover';
      if (fit !== 'cover' || !g) {
        // Non-cover, or dimensions not known yet (before img load).
        this._img.style.width = '100%';
        this._img.style.height = '100%';
        this._img.style.left = '50%';
        this._img.style.top = '50%';
        this._img.style.objectFit = fit;
        this._img.style.objectPosition = this.getAttribute('position') || '50% 50%';
        return;
      }
      // Cover baseline: img fills the frame on its tighter axis at s=1, so
      // pan works immediately on the overflowing axis without zooming first.
      // Width/height and left/top are all frame-% — depends only on the
      // frame aspect ratio, so a responsive resize keeps the same crop. The
      // spill layer mirrors the same box so its corners = image corners.
      const k = g.base * this._view.s;
      const w = g.iw * k / g.fw * 100 + '%';
      const h = g.ih * k / g.fh * 100 + '%';
      const l = 50 + this._view.x + '%';
      const t = 50 + this._view.y + '%';
      this._img.style.width = w;
      this._img.style.height = h;
      this._img.style.left = l;
      this._img.style.top = t;
      this._img.style.objectFit = '';
      this._spill.style.width = w;
      this._spill.style.height = h;
      this._spill.style.left = l;
      this._spill.style.top = t;
    }
    _commitView() {
      const v = {
        s: this._view.s,
        x: this._view.x,
        y: this._view.y
      };
      if (this._userUrl) v.u = this._userUrl;
      // Framing-only (no u) persists too so an author-src slot remembers its
      // crop; clearing the sidecar still falls through to src=.
      if (this.id) setSlot(this.id, v);else {
        this._local = v;
      }
    }
    _render() {
      // Shape / mask. Presets use border-radius so the dashed ring can
      // follow the rounded outline; clip-path is only applied for an
      // explicit `mask` (the ring is hidden there since a rectangle
      // dashed border chopped by an arbitrary polygon looks broken).
      const mask = this.getAttribute('mask');
      const shape = (this.getAttribute('shape') || 'rounded').toLowerCase();
      let radius = '';
      if (shape === 'circle') radius = '50%';else if (shape === 'pill') radius = '9999px';else if (shape === 'rounded') {
        const n = parseFloat(this.getAttribute('radius'));
        radius = (Number.isFinite(n) ? n : 12) + 'px';
      }
      this._frame.style.borderRadius = mask ? '' : radius;
      this._frame.style.clipPath = mask || '';
      this._ring.style.borderRadius = mask ? '' : radius;
      this._ring.style.display = mask ? 'none' : '';

      // Controls and reframe entry gate on this so share links stay read-only.
      const editable = !!(window.omelette && window.omelette.writeFile);
      this.toggleAttribute('data-editable', editable);
      this._sub.style.display = editable ? '' : 'none';

      // Content. The sidecar is also writable by the agent's write_file
      // tool, so its value isn't guaranteed canvas-originated — only accept
      // data:image/ URLs from it. The `src` attribute is author-controlled
      // (Claude wrote it into the HTML) so it passes through unchanged.
      let stored = this.id ? getSlot(this.id) : this._local;
      if (stored && stored.u && !/^data:image\//i.test(stored.u)) stored = null;
      const srcAttr = this.getAttribute('src') || '';
      this._userUrl = stored && stored.u || null;
      const url = this._userUrl || srcAttr;
      // Don't clobber an in-flight reframe with a store-triggered re-render.
      if (!this.hasAttribute('data-reframe')) {
        this._view = {
          s: stored && Number.isFinite(stored.s) ? clampS(stored.s) : 1,
          x: stored && Number.isFinite(stored.x) ? stored.x : 0,
          y: stored && Number.isFinite(stored.y) ? stored.y : 0
        };
      }
      this._cap.textContent = this.getAttribute('placeholder') || 'Drop an image';
      // Toggle via style.display — the [hidden] attribute alone loses to
      // the display:flex / display:block rules in the stylesheet above.
      if (url) {
        if (this._img.getAttribute('src') !== url) {
          this._img.src = url;
          this._ghost.src = url;
        }
        this._img.style.display = 'block';
        this._empty.style.display = 'none';
        this.setAttribute('data-filled', '');
        this._clampView();
        this._applyView();
      } else {
        this._img.style.display = 'none';
        this._img.removeAttribute('src');
        this._ghost.removeAttribute('src');
        this._empty.style.display = 'flex';
        this.removeAttribute('data-filled');
      }
    }
  }
  if (!customElements.get('image-slot')) {
    customElements.define('image-slot', ImageSlot);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "slides/image-slot.js", error: String((e && e.message) || e) }); }

// ui_kits/website/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Button({
  variant = 'primary',
  children,
  onClick,
  size = 'md',
  className,
  style,
  ...props
}) {
  const base = {
    font: '600 15px/1 var(--font-sans)',
    padding: size === 'lg' ? '18px 28px' : size === 'sm' ? '10px 18px' : '14px 22px',
    fontSize: size === 'lg' ? 17 : size === 'sm' ? 13 : 15,
    minHeight: size === 'lg' ? 53 : size === 'sm' ? 44 : 46,
    /* WCAG 2.5.5 44x44 touch target floor */
    boxSizing: 'border-box',
    border: 0,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    borderRadius: 0,
    letterSpacing: '-.005em',
    transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast), box-shadow var(--dur-fast) var(--ease-out)'
  };
  /* --btn-bg is set by the hover and press rules in colors_and_type.css */
  const variants = {
    primary: {
      background: 'var(--btn-bg, var(--tha-navy))',
      color: 'var(--tha-lime)'
    },
    lime: {
      background: 'var(--btn-bg, var(--tha-lime))',
      color: 'var(--tha-navy)'
    },
    ghost: {
      background: 'var(--btn-bg, transparent)',
      color: 'var(--tha-navy)',
      border: '1.5px solid var(--tha-navy)'
    },
    ghostLight: {
      background: 'var(--btn-bg, transparent)',
      color: 'var(--tha-paper)',
      border: '1.5px solid var(--tha-paper)'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    className: ['tha-btn', `tha-btn--${variant}`, className].filter(Boolean).join(' '),
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, props), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Button.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Circle.jsx
try { (() => {
// Hand-drawn circle annotation around children
function Circle({
  children,
  color = 'var(--tha-lime)',
  rotate = -2
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-block',
      padding: '0 6px'
    }
  }, children, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 200 60",
    preserveAspectRatio: "none",
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: '-14% -4%',
      width: '108%',
      height: '128%',
      overflow: 'visible',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("ellipse", {
    cx: "100",
    cy: "30",
    rx: "94",
    ry: "26",
    fill: "none",
    stroke: color,
    strokeWidth: "3",
    strokeLinecap: "round",
    transform: `rotate(${rotate} 100 30)`
  })));
}
Object.assign(__ds_scope, { Circle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Circle.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Em.jsx
try { (() => {
function Em({
  children,
  color
}) {
  return /*#__PURE__*/React.createElement("em", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontStyle: 'italic',
      fontWeight: 400,
      color: color || 'inherit'
    }
  }, children);
}
Object.assign(__ds_scope, { Em });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Em.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Eyebrow.jsx
try { (() => {
function Eyebrow({
  children,
  color,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 12px/1 var(--font-sans)',
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      color: color || 'var(--fg-2)',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CTABand.jsx
try { (() => {
function CTABand() {
  return /*#__PURE__*/React.createElement("section", {
    className: "tha-ctaband",
    style: {
      '--focus-ring': 'var(--tha-lime)',
      background: 'var(--tha-purple)',
      color: 'var(--fg-on-dark)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "tha-ctaband__grid",
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, {
    color: "var(--tha-aqua)"
  }, "For companies with something to prove"), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: '700 clamp(40px, 5vw, 72px)/1.02 var(--font-sans)',
      letterSpacing: '-.02em',
      color: 'var(--fg-on-dark)',
      marginTop: 20,
      marginBottom: 0,
      maxWidth: '16ch'
    }
  }, "Tell us what you're ", /*#__PURE__*/React.createElement(__ds_scope.Em, {
    color: "var(--tha-lime)"
  }, "up against."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 18px/1.5 var(--font-sans)',
      color: 'var(--tha-aqua)',
      margin: 0,
      maxWidth: '34ch'
    }
  }, "Launch, reposition, defend, scale. One sentence from you, two back from us."), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "lime",
    size: "lg"
  }, "Start a conversation \u2192"))));
}
Object.assign(__ds_scope, { CTABand });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CTABand.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CaseStudyGrid.jsx
try { (() => {
// Case-study grid — each card gets a secondary-color rule, image wash and dot.
// The accent colours shapes only: as tag text on navy, purple is 1.5:1 and teal 2.0:1.
function CaseStudyGrid() {
  const cases = [{
    client: 'Enterprise AI startup',
    tag: 'Launch narrative',
    headline: 'From stealth to front page in six weeks.',
    stat: '38 tier-1 placements',
    accent: 'var(--tha-violet)',
    img: '../../assets/photography/team-conversation.jpg'
  }, {
    client: 'Global cloud provider',
    tag: 'Thought leadership',
    headline: 'A CTO who people actually quote.',
    stat: '4.2M audience reach',
    accent: 'var(--tha-aqua)',
    img: '../../assets/photography/presenting-to-the-room.jpg'
  }, {
    client: 'Fintech infrastructure',
    tag: 'Category creation',
    headline: 'Named the category. Owned the category.',
    stat: 'Featured in 12 Tier-1s',
    accent: 'var(--tha-teal)',
    img: '../../assets/photography/open-plan-discussion.jpg'
  }, {
    client: 'Developer platform',
    tag: 'Community + content',
    headline: 'Turned a docs site into a movement.',
    stat: '92k new signups',
    accent: 'var(--tha-purple)',
    img: '../../assets/photography/product-in-context.jpg'
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "tha-section",
    style: {
      background: 'var(--bg-1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "tha-casegrid__head",
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: 64
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, "Selected work"), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: '700 clamp(40px, 5.5vw, 72px)/1.02 var(--font-sans)',
      letterSpacing: '-.02em',
      color: 'var(--tha-navy)',
      marginTop: 16,
      marginBottom: 0,
      maxWidth: '14ch'
    }
  }, "Stories that ", /*#__PURE__*/React.createElement(__ds_scope.Em, {
    color: "var(--tha-purple)"
  }, "moved"), " something.")), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghost"
  }, "All case studies \u2192")), /*#__PURE__*/React.createElement("div", {
    className: "tha-casegrid",
    style: {
      display: 'grid',
      gap: 48
    }
  }, cases.map(c => /*#__PURE__*/React.createElement("a", {
    key: c.client,
    href: "#",
    style: {
      display: 'block',
      textDecoration: 'none',
      color: 'inherit',
      borderTop: `2.5px solid ${c.accent}`,
      paddingTop: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      flexWrap: 'wrap',
      gap: '8px 16px',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 11px/1 var(--font-sans)',
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      color: 'var(--fg-on-dark)',
      padding: '6px 10px',
      background: 'var(--tha-navy)'
    }
  }, c.tag), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 12px/1 var(--font-mono)',
      color: 'var(--fg-2)'
    }
  }, c.client)), /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '4/3',
      overflow: 'hidden',
      background: 'var(--tha-navy-100)',
      marginBottom: 24,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: c.img,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: c.accent,
      mixBlendMode: 'multiply',
      opacity: 0.12
    }
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: '600 32px/1.12 var(--font-sans)',
      letterSpacing: '-.02em',
      color: 'var(--tha-navy)',
      margin: '0 0 12px',
      maxWidth: '18ch'
    }
  }, c.headline), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 13px/1 var(--font-mono)',
      color: 'var(--fg-2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      color: c.accent
    }
  }, "\u25CF"), "  ", c.stat, "  \u2192"))))));
}
Object.assign(__ds_scope, { CaseStudyGrid });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CaseStudyGrid.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
function Footer() {
  const cols = {
    Agency: ['About', 'People', 'Careers', 'Newsroom'],
    Work: ['Case studies', 'Clients', 'Awards'],
    Services: ['Earned media', 'Content', 'Digital', 'Creative', 'AI comms'],
    Offices: ['San Jose', 'London', 'Singapore', 'Taipei', 'Tokyo', 'Beijing']
  };
  return /*#__PURE__*/React.createElement("footer", {
    className: "tha-footer",
    style: {
      '--focus-ring': 'var(--tha-lime)',
      background: 'var(--tha-navy-900)',
      color: 'var(--fg-on-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "tha-footer__grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tha-footer__brand"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-horizontal-white-lime.svg",
    alt: "The Hoffman Agency",
    style: {
      height: 44,
      display: 'block',
      marginBottom: 32
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '700 36px/1.1 var(--font-sans)',
      letterSpacing: '-.02em',
      color: 'var(--fg-on-dark)',
      margin: 0,
      maxWidth: '12ch'
    }
  }, "Tell us your ", /*#__PURE__*/React.createElement(__ds_scope.Em, {
    color: "var(--tha-lime)"
  }, "story.")), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "lime",
    style: {
      marginTop: 28
    }
  }, "hello@hoffman.com \u2192")), Object.entries(cols).map(([title, items]) => /*#__PURE__*/React.createElement("div", {
    key: title
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 12px/1 var(--font-sans)',
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      color: 'var(--tha-lime)',
      marginBottom: 20
    }
  }, title), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      font: '400 15px/1 var(--font-sans)',
      color: 'var(--tha-navy-200)',
      textDecoration: 'none'
    }
  }, it))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid rgba(255,255,255,.1)',
      paddingTop: 28,
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '16px 24px',
      font: '400 13px/1 var(--font-sans)',
      color: 'var(--tha-navy-300)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 The Hoffman Agency \xB7 est. 1987"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--tha-navy-300)',
      textDecoration: 'none'
    }
  }, "Privacy"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--tha-navy-300)',
      textDecoration: 'none'
    }
  }, "Terms"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--tha-navy-300)',
      textDecoration: 'none'
    }
  }, "LinkedIn \u2192")))));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    className: "tha-hero",
    style: {
      background: 'var(--bg-1)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "tha-hero__grid",
    style: {
      maxWidth: 1240,
      margin: '0 auto',
      position: 'relative',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, {
    style: {
      marginBottom: 32,
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      background: 'var(--tha-lime)',
      borderRadius: 999,
      display: 'inline-block',
      marginRight: 10,
      verticalAlign: 'middle'
    }
  }), "Integrated communications for tech"), /*#__PURE__*/React.createElement("h1", {
    className: "tha-hero__title",
    style: {
      font: '800 clamp(min(44px, 10vw), 5.6vw, 84px)/1.02 var(--font-sans)',
      letterSpacing: '-.03em',
      color: 'var(--tha-navy)',
      margin: 0
    }
  }, "Complexity out.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement(__ds_scope.Em, {
    color: "var(--tha-purple)"
  }, "Clarity"), " in."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 20px/1.5 var(--font-sans)',
      color: 'var(--fg-2)',
      maxWidth: '42ch',
      marginTop: 40,
      marginBottom: 40
    }
  }, "We help tech companies turn hard business problems into stories people actually remember \u2014 across earned, digital, social, content and AI."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "lg"
  }, "See the work ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18
    }
  }, "\u2192")), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "ghost",
    size: "lg"
  }, "Our approach"))), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0,
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/storyline-navy-lime.svg",
    alt: "",
    style: {
      width: '100%',
      maxWidth: 460,
      height: 'auto',
      display: 'block',
      pointerEvents: 'none'
    }
  }))));
}
Object.assign(__ds_scope, { Hero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Nav.jsx
try { (() => {
const {
  useState: useNavState
} = React;
function Nav({
  onNavigate,
  active
}) {
  const [open, setOpen] = useNavState(false);
  const links = ['Work', 'Services', 'Thinking', 'About', 'Careers'];
  const go = dest => {
    if (onNavigate) onNavigate(dest);
    setOpen(false);
  };
  return /*#__PURE__*/React.createElement("nav", {
    className: "tha-nav",
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '22px 48px',
      borderBottom: '1px solid var(--border-2)',
      background: 'var(--bg-1)',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      go('home');
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-horizontal-navy-lime.svg",
    alt: "The Hoffman Agency",
    style: {
      height: 38,
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "tha-nav__toggle",
    "aria-expanded": open,
    "aria-controls": "tha-nav-links",
    "aria-label": open ? 'Close menu' : 'Open menu',
    onClick: () => setOpen(o => !o),
    style: {
      background: 'none',
      border: '1px solid var(--tha-navy-400)',
      borderRadius: 6,
      width: 44,
      height: 44,
      cursor: 'pointer',
      color: 'var(--tha-navy)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      font: '400 20px/1 var(--font-sans)'
    }
  }, open ? '✕' : '☰')), /*#__PURE__*/React.createElement("div", {
    id: "tha-nav-links",
    className: `tha-nav__links${open ? ' is-open' : ''}`
  }, links.map(l => /*#__PURE__*/React.createElement("button", {
    key: l,
    type: "button",
    onClick: () => go(l.toLowerCase()),
    "aria-current": active === l.toLowerCase() ? 'page' : undefined,
    style: {
      display: 'inline-flex',
      alignItems: 'flex-end',
      minHeight: 44,
      /* 44px hit area; text stays bottom-aligned so the underline sits snug beneath it */
      background: 'none',
      border: 0,
      cursor: 'pointer',
      font: '500 14px/1 var(--font-sans)',
      color: active === l.toLowerCase() ? 'var(--tha-navy)' : 'var(--fg-2)',
      letterSpacing: '-.005em',
      padding: '0 6px 6px',
      /* the lime rule alone is 1.3:1 on paper; the navy edge under it carries the state */
      borderBottom: active === l.toLowerCase() ? '2px solid var(--tha-navy)' : '2px solid transparent',
      boxShadow: active === l.toLowerCase() ? 'inset 0 -3px 0 var(--tha-lime)' : 'none'
    }
  }, l)), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "sm",
    onClick: () => go('contact')
  }, "Start a conversation ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16
    }
  }, "\u2192"))));
}
Object.assign(__ds_scope, { Nav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/PaletteStrip.jsx
try { (() => {
function PaletteStrip() {
  const stops = [{
    bg: 'var(--tha-navy)',
    w: 30,
    label: 'Navy',
    fg: 'var(--tha-lime)'
  }, {
    bg: 'var(--tha-lime)',
    w: 30,
    label: 'Lime',
    fg: 'var(--tha-navy)'
  }, {
    bg: 'var(--tha-violet)',
    w: 10,
    label: 'Lavender',
    fg: 'var(--tha-navy)'
  }, {
    bg: 'var(--tha-purple)',
    w: 10,
    label: 'Purple',
    fg: 'var(--tha-lime)'
  }, {
    bg: 'var(--tha-aqua)',
    w: 10,
    label: 'Cyan',
    fg: 'var(--tha-navy)'
  }, {
    bg: 'var(--tha-teal)',
    w: 10,
    label: 'Teal',
    fg: 'var(--tha-aqua)'
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "tha-palettestrip"
  }, stops.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.label,
    style: {
      flex: `${s.w} ${s.w} ${s.w}%`,
      background: s.bg,
      color: s.fg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 12px',
      font: '700 12px/1 var(--font-sans)',
      letterSpacing: '.14em',
      textTransform: 'uppercase'
    }
  }, /*#__PURE__*/React.createElement("span", null, s.label), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 11px/1 var(--font-mono)',
      letterSpacing: '.06em'
    }
  }, s.w, "%"))));
}
Object.assign(__ds_scope, { PaletteStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/PaletteStrip.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/QuoteBlock.jsx
try { (() => {
// Teal-background quote band. Gives teal its 10% share.
function QuoteBlock() {
  return /*#__PURE__*/React.createElement("section", {
    className: "tha-section",
    style: {
      background: 'var(--tha-teal)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, {
    color: "var(--tha-aqua)"
  }, "Client \xB7 VP Communications, Fortune 500 tech"), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      font: '400 italic clamp(36px, 4.5vw, 64px)/1.15 var(--font-serif)',
      color: 'var(--tha-paper)',
      margin: '32px 0 40px',
      padding: 0,
      border: 0,
      maxWidth: '22ch'
    }
  }, "\u201CThey turned a dense technical launch into a story our board actually repeated.\u201D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 999,
      background: 'var(--tha-aqua)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '600 15px/1.4 var(--font-sans)',
      color: 'var(--tha-paper)'
    }
  }, "Sarah Okonjo", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: 'var(--tha-aqua)'
    }
  }, "VP Communications \xB7 NovaGraph")))));
}
function StorylineDivider({
  variant = 'light'
}) {
  /* one file serves both: on navy its box merges with the ground and the lime line carries it.
     storyline-navy-white.svg has no white in it, so on navy it disappeared. */
  const src = '../../assets/storyline-navy-lime.svg';
  const bg = variant === 'dark' ? 'var(--tha-navy)' : 'var(--bg-1)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: bg,
      padding: '40px 0',
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "",
    style: {
      height: 140,
      width: 'auto'
    }
  }));
}
Object.assign(__ds_scope, { QuoteBlock, StorylineDivider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/QuoteBlock.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Scribble.jsx
try { (() => {
// Hand-drawn lime underline under inline text
function Scribble({
  children,
  color = 'var(--tha-lime)',
  strokeWidth = 5
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-block'
    }
  }, children, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 200 30",
    preserveAspectRatio: "none",
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      left: '-2%',
      bottom: '-0.15em',
      width: '104%',
      height: '0.35em',
      overflow: 'visible',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 4 20 Q 50 4, 100 18 T 196 12",
    stroke: color,
    strokeWidth: strokeWidth,
    fill: "none",
    strokeLinecap: "round"
  })));
}
Object.assign(__ds_scope, { Scribble });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Scribble.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Services.jsx
try { (() => {
// Services — each discipline gets a secondary color accent, on the dot only: as number
// text on navy, purple is 1.5:1 and teal 2.0:1.
// Palette rotates through: lavender, purple, cyan, teal, plus two lime.
function Services() {
  const services = [{
    name: 'Earned media',
    desc: 'Pitches that land. Narratives that travel.',
    accent: 'var(--tha-violet)'
  }, {
    name: 'Content',
    desc: 'Long-form that earns its runtime.',
    accent: 'var(--tha-aqua)'
  }, {
    name: 'Digital + social',
    desc: 'Opinions sharp enough to share.',
    accent: 'var(--tha-lime)'
  }, {
    name: 'Creative',
    desc: 'Campaigns with a pulse, not a pitch deck.',
    accent: 'var(--tha-purple)'
  }, {
    name: 'AI communications',
    desc: 'For the companies building it, and the ones catching up.',
    accent: 'var(--tha-teal)'
  }, {
    name: 'Research + strategy',
    desc: 'The argument, before the asset.',
    accent: 'var(--tha-lime)'
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "tha-section",
    style: {
      background: 'var(--tha-navy)',
      color: 'var(--fg-on-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1240,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, {
    color: "var(--tha-lime)"
  }, "What we do"), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: '700 clamp(40px, 5.5vw, 80px)/1.02 var(--font-sans)',
      letterSpacing: '-.02em',
      color: 'var(--fg-on-dark)',
      maxWidth: '16ch',
      marginTop: 18,
      marginBottom: 80
    }
  }, "Six disciplines.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement(__ds_scope.Em, {
    color: "var(--tha-lime)"
  }, "One"), " story."), /*#__PURE__*/React.createElement("div", {
    className: "tha-services__grid"
  }, services.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: s.name,
    className: "tha-services__item",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      width: 14,
      height: 14,
      background: s.accent,
      borderRadius: 999
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 13px/1 var(--font-mono)',
      color: 'var(--fg-on-dark-2)'
    }
  }, "0", i + 1)), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: '600 28px/1.1 var(--font-sans)',
      letterSpacing: '-.015em',
      margin: '4px 0 6px'
    }
  }, s.name), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 15px/1.5 var(--font-sans)',
      color: 'var(--tha-navy-200)',
      margin: 0,
      maxWidth: '32ch'
    }
  }, s.desc))))));
}
Object.assign(__ds_scope, { Services });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/StatsStrip.jsx
try { (() => {
function StatsStrip() {
  const stats = [{
    num: '39',
    unit: 'years',
    label: 'Tech comms, specifically.',
    color: 'var(--tha-violet)'
  }, {
    num: '7',
    unit: 'offices',
    label: 'SJ · LDN · SG · TPE · TKY · BJ · SEL.',
    color: 'var(--tha-aqua)'
  }, {
    num: '312',
    unit: 'clients',
    label: 'From pre-seed to Fortune 50.',
    color: 'var(--tha-lime)'
  }, {
    num: '4.2B',
    unit: 'reach',
    label: 'Earned impressions in 2025.',
    color: 'var(--tha-teal)'
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "tha-statsstrip__section",
    style: {
      background: 'var(--bg-1)',
      borderTop: '1.5px solid var(--tha-navy)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "tha-statsstrip",
    style: {
      maxWidth: 1240,
      margin: '0 auto'
    }
  }, stats.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.unit,
    className: "tha-statsstrip__item",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 4,
      background: s.color,
      marginBottom: 6
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '800 56px/1 var(--font-sans)',
      letterSpacing: '-.03em',
      color: 'var(--tha-navy)'
    }
  }, s.num), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 14px/1 var(--font-mono)',
      color: 'var(--fg-2)',
      /* the accent stays on the rule above: as text on paper it is 1.1 to 2.9:1 */
      textTransform: 'uppercase',
      letterSpacing: '.1em'
    }
  }, s.unit)), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 14px/1.4 var(--font-sans)',
      color: 'var(--fg-2)'
    }
  }, s.label)))));
}
Object.assign(__ds_scope, { StatsStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/StatsStrip.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/AppUI.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ReactRef = typeof React !== 'undefined' ? React : null;
function mergeStyle(...styles) {
  return Object.assign({}, ...styles.filter(Boolean));
}

/* One id per field. The label's Latin letters keep it readable and useId keeps it unique,
   so a Japanese label, a repeated label or a JSX label still links to its own control. */
function useFieldId(label, id) {
  const unique = ReactRef.useId().replace(/:/g, '');
  const slug = typeof label === 'string' ? label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : '';
  return id || `${slug || 'field'}-${unique}`;
}

/* An option is a plain value or { label, value }. An empty string is a real value. */
function readOption(option) {
  if (option === null || typeof option !== 'object') return {
    value: option,
    label: option
  };
  const value = option.value !== undefined ? option.value : option.label;
  return {
    value,
    label: option.label !== undefined ? option.label : value
  };
}
const ERROR_TEXT = '#B83434'; /* darkened from --danger (4.47:1 on sand) to clear 4.5:1 as small text on every light ground */

/* Label, control, message. The message sits outside the label so it does not become part of the
   control's name; the control points at it, and an error is announced when it appears. */
function Field({
  id,
  label,
  aside,
  helper,
  error,
  style,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: mergeStyle({
      font: '600 13px/1.25 var(--font-sans)',
      color: 'var(--fg-1)',
      minWidth: 0
    }, style)
  }, aside ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: id
  }, label), aside) : /*#__PURE__*/React.createElement("label", {
    htmlFor: id,
    style: {
      display: 'block'
    }
  }, label), children, error || helper ? /*#__PURE__*/React.createElement("div", {
    key: error ? 'error' : 'helper',
    id: `${id}-message`,
    role: error ? 'alert' : undefined,
    style: {
      font: '400 12px/1.45 var(--font-sans)',
      color: error ? ERROR_TEXT : 'var(--fg-2)',
      marginTop: 6
    }
  }, error || helper) : null);
}
function fieldAria(id, {
  helper,
  error
}, describedBy) {
  return {
    'aria-invalid': error ? true : undefined,
    'aria-describedby': [describedBy, helper || error ? `${id}-message` : null].filter(Boolean).join(' ') || undefined
  };
}
const controlBase = {
  boxSizing: 'border-box',
  width: '100%',
  minHeight: 42,
  padding: '10px 12px',
  border: '1px solid var(--tha-navy-400)',
  /* --border-2 (1.53:1) fails the 3:1 UI-boundary minimum at rest */
  borderRadius: 'var(--radius-2)',
  background: 'var(--tha-white)',
  color: 'var(--fg-1)',
  font: '400 14px/1.3 var(--font-sans)',
  outlineColor: 'var(--focus-ring, var(--tha-navy))'
};
function AppButton({
  variant = 'primary',
  size = 'md',
  children,
  className,
  style,
  disabled,
  loading,
  ...props
}) {
  /* --btn-bg is set by the hover and press rules in colors_and_type.css */
  const variants = {
    primary: {
      background: 'var(--btn-bg, var(--tha-navy))',
      color: 'var(--tha-lime)',
      borderColor: 'var(--tha-navy)'
    },
    secondary: {
      background: 'var(--btn-bg, var(--tha-lime))',
      color: 'var(--tha-navy)',
      borderColor: 'var(--tha-lime)'
    },
    neutral: {
      background: 'var(--btn-bg, var(--tha-white))',
      color: 'var(--tha-navy)',
      borderColor: 'var(--tha-navy-400)'
    },
    danger: {
      background: 'var(--btn-bg, var(--danger))',
      color: 'var(--tha-white)',
      borderColor: 'var(--danger)'
    },
    ghost: {
      background: 'var(--btn-bg, transparent)',
      color: 'var(--tha-navy)',
      borderColor: 'var(--tha-navy)'
    }
  };
  const sizes = {
    sm: {
      minHeight: 34,
      padding: '8px 12px',
      fontSize: 12
    },
    md: {
      minHeight: 40,
      padding: '10px 14px',
      fontSize: 14
    },
    lg: {
      minHeight: 46,
      padding: '12px 18px',
      fontSize: 15
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: ['tha-btn', `tha-btn--${variant}`, className].filter(Boolean).join(' '),
    disabled: disabled || loading,
    "aria-busy": loading || undefined,
    style: mergeStyle({
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      border: '1.5px solid',
      borderRadius: 'var(--radius-0)',
      cursor: disabled || loading ? 'not-allowed' : 'pointer',
      font: '700 14px/1 var(--font-sans)',
      letterSpacing: 'var(--track-normal)',
      opacity: disabled ? .48 : 1,
      transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)'
    }, sizes[size], variants[variant], style)
  }, props), loading ? 'Working...' : children);
}
function TextField({
  label,
  helper,
  error,
  id,
  prefix,
  suffix,
  style,
  inputStyle,
  'aria-describedby': describedBy,
  ...props
}) {
  const inputId = useFieldId(label, id);
  const affix = {
    font: '500 13px/1 var(--font-mono)',
    color: 'var(--fg-2)'
  };
  return /*#__PURE__*/React.createElement(Field, {
    id: inputId,
    label: label,
    helper: helper,
    error: error,
    style: style
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginTop: 7
    }
  }, prefix ? /*#__PURE__*/React.createElement("span", {
    style: affix
  }, prefix) : null, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId
  }, fieldAria(inputId, {
    helper,
    error
  }, describedBy), {
    style: mergeStyle(controlBase, error && {
      borderColor: 'var(--danger)'
    }, inputStyle)
  }, props)), suffix ? /*#__PURE__*/React.createElement("span", {
    style: affix
  }, suffix) : null));
}
function TextareaField({
  label,
  helper,
  error,
  id,
  style,
  inputStyle,
  rows = 4,
  'aria-describedby': describedBy,
  ...props
}) {
  const inputId = useFieldId(label, id);
  return /*#__PURE__*/React.createElement(Field, {
    id: inputId,
    label: label,
    helper: helper,
    error: error,
    style: style
  }, /*#__PURE__*/React.createElement("textarea", _extends({
    id: inputId,
    rows: rows
  }, fieldAria(inputId, {
    helper,
    error
  }, describedBy), {
    style: mergeStyle(controlBase, {
      display: 'block',
      minHeight: 104,
      resize: 'vertical',
      marginTop: 7,
      lineHeight: 1.45
    }, error && {
      borderColor: 'var(--danger)'
    }, inputStyle)
  }, props)));
}
function SelectField({
  label,
  helper,
  error,
  id,
  options = [],
  style,
  inputStyle,
  'aria-describedby': describedBy,
  ...props
}) {
  const inputId = useFieldId(label, id);
  return /*#__PURE__*/React.createElement(Field, {
    id: inputId,
    label: label,
    helper: helper,
    error: error,
    style: style
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: inputId
  }, fieldAria(inputId, {
    helper,
    error
  }, describedBy), {
    style: mergeStyle(controlBase, {
      display: 'block',
      marginTop: 7
    }, error && {
      borderColor: 'var(--danger)'
    }, inputStyle)
  }, props), options.map(readOption).map(option => /*#__PURE__*/React.createElement("option", {
    key: String(option.value),
    value: option.value
  }, option.label))));
}
function DateField(props) {
  return /*#__PURE__*/React.createElement(TextField, _extends({
    type: "date"
  }, props));
}
function FileField({
  label,
  helper,
  error,
  id,
  style,
  inputStyle,
  'aria-describedby': describedBy,
  ...props
}) {
  const inputId = useFieldId(label, id);
  return /*#__PURE__*/React.createElement(Field, {
    id: inputId,
    label: label,
    helper: helper,
    error: error,
    style: style
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: "file"
  }, fieldAria(inputId, {
    helper,
    error
  }, describedBy), {
    style: mergeStyle(controlBase, {
      display: 'block',
      marginTop: 7,
      paddingTop: 9
    }, error && {
      borderColor: 'var(--danger)'
    }, inputStyle)
  }, props)));
}
function SliderField({
  label,
  helper,
  error,
  value,
  defaultValue = 50,
  min = 0,
  max = 100,
  id,
  style,
  onChange,
  'aria-describedby': describedBy,
  ...props
}) {
  const inputId = useFieldId(label, id);
  const [local, setLocal] = ReactRef.useState(defaultValue);
  const current = value !== undefined ? value : local;
  return /*#__PURE__*/React.createElement(Field, {
    id: inputId,
    label: label,
    aside: /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        font: '500 12px/1 var(--font-mono)',
        color: 'var(--fg-2)'
      }
    }, current),
    helper: helper,
    error: error,
    style: style
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: "range",
    value: current,
    min: min,
    max: max,
    onChange: event => {
      setLocal(event.target.value);
      if (onChange) onChange(event);
    }
  }, fieldAria(inputId, {
    helper,
    error
  }, describedBy), {
    style: {
      display: 'block',
      boxSizing: 'border-box',
      width: '100%',
      accentColor: 'var(--tha-navy)',
      margin: '12px 0 0'
    }
  }, props)));
}
function Checkbox({
  label,
  helper,
  style,
  ...props
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: mergeStyle({
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start',
      font: '500 14px/1.35 var(--font-sans)',
      color: 'var(--fg-1)',
      cursor: 'pointer'
    }, style)
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    style: {
      width: 17,
      height: 17,
      accentColor: 'var(--tha-navy)',
      marginTop: 1
    }
  }, props)), /*#__PURE__*/React.createElement("span", null, label, helper ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginTop: 3,
      font: '400 12px/1.4 var(--font-sans)',
      color: 'var(--fg-2)'
    }
  }, helper) : null));
}
function RadioGroup({
  label,
  name,
  options = [],
  value,
  defaultValue,
  style,
  onChange
}) {
  const fallbackName = ReactRef.useId();
  const [local, setLocal] = ReactRef.useState(defaultValue);
  const current = value !== undefined ? value : local;
  return /*#__PURE__*/React.createElement("fieldset", {
    style: mergeStyle({
      border: 0,
      padding: 0,
      margin: 0,
      minWidth: 0
    }, style)
  }, /*#__PURE__*/React.createElement("legend", {
    style: {
      font: '600 13px/1.25 var(--font-sans)',
      color: 'var(--fg-1)',
      marginBottom: 10,
      padding: 0
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 9
    }
  }, options.map(readOption).map(option => /*#__PURE__*/React.createElement("label", {
    key: String(option.value),
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      font: '500 14px/1.3 var(--font-sans)',
      color: 'var(--fg-1)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "radio",
    name: name || fallbackName,
    value: option.value,
    checked: current === option.value,
    onChange: event => {
      setLocal(option.value);
      if (onChange) onChange(event);
    },
    style: {
      width: 17,
      height: 17,
      accentColor: 'var(--tha-navy)'
    }
  }), option.label))));
}
function Toggle({
  label,
  checked,
  defaultChecked = false,
  onChange,
  style
}) {
  const [local, setLocal] = ReactRef.useState(defaultChecked);
  const isOn = checked !== undefined ? checked : local;
  return /*#__PURE__*/React.createElement("label", {
    style: mergeStyle({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 14,
      font: '600 14px/1.25 var(--font-sans)',
      color: 'var(--fg-1)',
      cursor: 'pointer'
    }, style)
  }, /*#__PURE__*/React.createElement("span", null, label), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: 42,
      height: 24,
      display: 'inline-flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    role: "switch",
    className: "tha-toggle-input",
    checked: isOn,
    onChange: event => {
      if (checked === undefined) setLocal(event.target.checked);
      if (onChange) onChange(event);
    },
    style: {
      position: 'absolute',
      inset: 0,
      opacity: 0,
      cursor: 'pointer'
    }
  }), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    className: "tha-toggle-track",
    style: {
      width: 42,
      height: 24,
      borderRadius: 'var(--radius-pill)',
      background: isOn ? 'var(--tha-navy)' : 'var(--tha-navy-400)',
      /* navy-200 is 1.5:1 on white: an off switch nobody sees */
      transition: 'background var(--dur-fast) var(--ease-out)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      top: 3,
      left: isOn ? 21 : 3,
      width: 18,
      height: 18,
      borderRadius: 'var(--radius-pill)',
      background: isOn ? 'var(--tha-lime)' : 'var(--tha-white)',
      transition: 'left var(--dur-fast) var(--ease-out)'
    }
  })));
}

/* Arrow keys, Home and End move between tabs; only the selected one is a Tab stop.
   Pass id to link panels: tab "reports-tab-<key>" controls the element with id "reports-panel-<key>". */
function Tabs({
  tabs = [],
  activeKey,
  defaultKey,
  onChange,
  id,
  label,
  style
}) {
  const [local, setLocal] = ReactRef.useState(defaultKey || tabs[0] && tabs[0].key);
  const listRef = ReactRef.useRef(null);
  const active = activeKey || local;
  const tabStop = tabs.some(tab => tab.key === active) ? active : tabs[0] && tabs[0].key;
  const select = key => {
    setLocal(key);
    if (onChange) onChange(key);
  };
  const onKeyDown = event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return; /* Alt+Left is the browser's Back */
    const nodes = Array.from(listRef.current.querySelectorAll('[role="tab"]'));
    const index = nodes.indexOf(document.activeElement);
    const target = {
      ArrowRight: (index + 1) % nodes.length,
      ArrowLeft: (index - 1 + nodes.length) % nodes.length,
      Home: 0,
      End: nodes.length - 1
    }[event.key];
    if (index < 0 || target === undefined) return;
    event.preventDefault();
    nodes[target].focus();
    select(tabs[target].key);
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: listRef,
    role: "tablist",
    "aria-label": label,
    onKeyDown: onKeyDown,
    style: mergeStyle({
      display: 'flex',
      gap: 2,
      borderBottom: '1px solid var(--border-2)'
    }, style)
  }, tabs.map(tab => /*#__PURE__*/React.createElement("button", {
    key: tab.key,
    type: "button",
    role: "tab",
    id: id ? `${id}-tab-${tab.key}` : undefined,
    "aria-controls": id ? `${id}-panel-${tab.key}` : undefined,
    "aria-selected": active === tab.key,
    tabIndex: tabStop === tab.key ? 0 : -1,
    onClick: () => select(tab.key),
    style: {
      padding: '11px 14px 9px',
      border: 0,
      /* the lime rule alone is 1.3:1 on paper; the navy edge under it carries the state */
      borderBottom: active === tab.key ? '2px solid var(--tha-navy)' : '2px solid transparent',
      boxShadow: active === tab.key ? 'inset 0 -3px 0 var(--tha-lime)' : 'none',
      background: active === tab.key ? 'var(--tha-navy-050)' : 'transparent',
      color: active === tab.key ? 'var(--tha-navy)' : 'var(--fg-2)',
      font: '700 13px/1 var(--font-sans)',
      cursor: 'pointer'
    }
  }, tab.label)));
}
function Breadcrumbs({
  items = [],
  style
}) {
  return /*#__PURE__*/React.createElement("nav", {
    "aria-label": "Breadcrumb",
    style: mergeStyle({
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'wrap',
      font: '500 12px/1 var(--font-sans)'
    }, style)
  }, items.map((item, index) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: item.href || item.label
  }, index > 0 ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--fg-3)'
    }
  }, "/") : null, /*#__PURE__*/React.createElement("a", {
    href: item.href || '#',
    "aria-current": index === items.length - 1 ? 'page' : undefined,
    style: {
      color: index === items.length - 1 ? 'var(--fg-1)' : 'var(--fg-link)',
      textDecoration: 'none'
    }
  }, item.label))));
}
function Pagination({
  page = 1,
  total = 5,
  onPageChange,
  style
}) {
  const pages = Array.from({
    length: total
  }, (_, index) => index + 1);
  return /*#__PURE__*/React.createElement("nav", {
    "aria-label": "Pagination",
    style: mergeStyle({
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }, style)
  }, pages.map(item => /*#__PURE__*/React.createElement("button", {
    key: item,
    type: "button",
    "aria-current": item === page ? 'page' : undefined,
    onClick: () => onPageChange && onPageChange(item),
    style: {
      minWidth: 34,
      height: 34,
      border: '1px solid var(--tha-navy-400)',
      background: item === page ? 'var(--tha-navy)' : 'var(--tha-white)',
      color: item === page ? 'var(--tha-lime)' : 'var(--fg-1)',
      font: '700 12px/1 var(--font-sans)',
      cursor: 'pointer'
    }
  }, item)));
}
function Sidebar({
  items = [],
  activeKey,
  onNavigate,
  style
}) {
  return /*#__PURE__*/React.createElement("aside", {
    style: mergeStyle({
      '--focus-ring': 'var(--tha-lime)',
      boxSizing: 'border-box',
      width: 232,
      background: 'var(--tha-navy)',
      color: 'var(--fg-on-dark)',
      padding: 18,
      display: 'grid',
      gap: 20,
      alignContent: 'start'
    }, style)
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-horizontal-white-lime.svg",
    alt: "The Hoffman Agency",
    style: {
      height: 30,
      width: 'auto'
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'grid',
      gap: 4
    }
  }, items.map(item => /*#__PURE__*/React.createElement("button", {
    key: item.key,
    type: "button",
    onClick: () => onNavigate && onNavigate(item.key),
    "aria-current": activeKey === item.key ? 'page' : undefined,
    style: {
      width: '100%',
      textAlign: 'left',
      padding: '11px 12px',
      border: 0,
      borderLeft: activeKey === item.key ? '4px solid var(--tha-lime)' : '4px solid transparent',
      background: activeKey === item.key ? 'rgba(255,255,255,.08)' : 'transparent',
      color: activeKey === item.key ? 'var(--tha-lime)' : 'var(--tha-navy-100)',
      font: '700 13px/1 var(--font-sans)',
      cursor: 'pointer'
    }
  }, item.label))));
}

/* Puts a position: fixed panel at a point in the window. A transformed or scaled ancestor has its own
   origin and units, so measure where the panel is and shift it from there. */
function moveTo(panel, left, top) {
  if (!panel.style.left) panel.style.left = panel.style.top = '0px';
  const now = panel.getBoundingClientRect();
  const scale = now.width / panel.offsetWidth || 1;
  panel.style.left = `${parseFloat(panel.style.left) + (left - now.left) / scale}px`;
  panel.style.top = `${parseFloat(panel.style.top) + (top - now.top) / scale}px`;
}

/* Runs place() while the panel is open, and again whenever anything scrolls, the window changes size,
   or the panel or the page grows: content that loads late doesn't re-render the popup. */
function usePlacement(open, place, panelRef) {
  ReactRef.useLayoutEffect(() => {
    if (!open) return undefined;
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    const sizes = new ResizeObserver(() => requestAnimationFrame(place));
    sizes.observe(panelRef.current);
    sizes.observe(document.body);
    return () => {
      sizes.disconnect();
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  });
}

/* Shared by Popover, Menu and MobileMenu. Escape closes and hands focus back to the trigger; a press
   outside, or focus moving on, closes. The panel is fixed to the window, so a Modal or Drawer that
   scrolls can't clip it. It lines up with the trigger's right edge, opens upwards when there is no
   room below, and never leaves the window. */
function usePopup(gap) {
  const [open, setOpen] = ReactRef.useState(false);
  const rootRef = ReactRef.useRef(null);
  const panelRef = ReactRef.useRef(null);
  const close = returnFocus => {
    setOpen(false);
    const trigger = returnFocus && rootRef.current && rootRef.current.querySelector('button, a[href], [tabindex]');
    if (trigger) trigger.focus();
  };
  usePlacement(open, () => {
    const panel = panelRef.current;
    if (!rootRef.current || !panel) return;
    const root = rootRef.current.getBoundingClientRect();
    const {
      clientWidth,
      clientHeight
    } = document.documentElement;
    panel.style.overflowY = panel.scrollHeight > clientHeight - 16 ? 'auto' : ''; /* only when it must: it clips the focus ring */
    const {
      width,
      height
    } = panel.getBoundingClientRect();
    const lowest = clientHeight - 8 - height;
    const above = root.top - gap - height;
    let top = root.bottom + gap;
    if (top > lowest) top = above >= 8 ? above : Math.max(8, lowest);
    moveTo(panel, Math.max(8, Math.min(root.right - width, clientWidth - 8 - width)), top);
  }, panelRef);
  ReactRef.useEffect(() => {
    if (!open) return undefined;
    const onPress = event => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPress, true);
    return () => document.removeEventListener('pointerdown', onPress, true);
  }, [open]);
  const rootProps = {
    ref: rootRef,
    'data-popup': '',
    onKeyDown: event => {
      if (event.key !== 'Escape' || !open) return;
      if (event.target.closest('[role="dialog"]') !== rootRef.current.closest('[role="dialog"]')) return; /* a dialog opened in here takes its own */
      event.stopPropagation(); /* one Escape closes this, not the Modal around it */
      close(true);
    },
    onBlur: event => {
      if (open && event.relatedTarget && !rootRef.current.contains(event.relatedTarget)) setOpen(false);
    }
  };
  const panelStyle = {
    '--focus-ring': 'var(--tha-navy)',
    /* a light panel, even when opened from a dark section */
    position: 'fixed',
    transition: 'none',
    /* a page-wide transition would animate each move */
    boxSizing: 'border-box',
    maxWidth: 'calc(100vw - 16px)',
    maxHeight: 'calc(100vh - 16px)',
    background: 'var(--tha-white)',
    border: '1px solid var(--border-2)',
    boxShadow: 'var(--shadow-2)',
    zIndex: 10
  };
  return {
    open,
    setOpen,
    close,
    rootProps,
    panelRef,
    panelStyle
  };
}
function PopupMenu({
  label,
  variant,
  items,
  gap,
  minWidth,
  itemStyle,
  style
}) {
  const {
    open,
    setOpen,
    close,
    rootProps,
    panelRef,
    panelStyle
  } = usePopup(gap);
  const menuId = ReactRef.useId();
  ReactRef.useEffect(() => {
    const first = open && panelRef.current && panelRef.current.querySelector('[role="menuitem"]');
    if (first) first.focus();
  }, [open]);
  const onMenuKeyDown = event => {
    if (event.key === 'Tab') close(true); /* no preventDefault: Tab then carries on from the trigger */
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const nodes = Array.from(panelRef.current.querySelectorAll('[role="menuitem"]'));
    const index = nodes.indexOf(document.activeElement);
    const target = {
      ArrowDown: (index + 1) % nodes.length,
      ArrowUp: (index - 1 + nodes.length) % nodes.length,
      Home: 0,
      End: nodes.length - 1
    }[event.key];
    if (target === undefined || !nodes[target]) return;
    event.preventDefault();
    nodes[target].focus();
  };
  return /*#__PURE__*/React.createElement("div", _extends({}, rootProps, {
    style: mergeStyle({
      position: 'relative',
      display: 'inline-block'
    }, style)
  }), /*#__PURE__*/React.createElement(AppButton, {
    variant: variant,
    size: "sm",
    onClick: () => setOpen(!open),
    onKeyDown: event => {
      if (event.key !== 'ArrowDown' || open) return;
      event.preventDefault();
      setOpen(true);
    },
    "aria-haspopup": "menu",
    "aria-expanded": open,
    "aria-controls": open ? menuId : undefined
  }, label), open ? /*#__PURE__*/React.createElement("div", {
    ref: panelRef,
    id: menuId,
    role: "menu",
    "aria-label": typeof label === 'string' ? label : undefined,
    onKeyDown: onMenuKeyDown,
    style: mergeStyle(panelStyle, {
      width: 'max-content',
      minWidth
    })
  }, items.map((item, index) => /*#__PURE__*/React.createElement("button", {
    key: index,
    type: "button",
    role: "menuitem",
    tabIndex: -1,
    onClick: () => {
      close(true);
      if (item.onSelect) item.onSelect();
    },
    style: mergeStyle({
      display: 'block',
      width: '100%',
      textAlign: 'left',
      border: 0,
      borderBottom: index < items.length - 1 ? '1px solid var(--border-3)' : 0,
      background: 'transparent',
      color: item.danger ? 'var(--danger)' : 'var(--fg-1)',
      font: '600 13px/1 var(--font-sans)',
      cursor: 'pointer'
    }, itemStyle)
  }, item.label))) : null);
}
function MobileMenu({
  label = 'Menu',
  items = [],
  style
}) {
  return /*#__PURE__*/React.createElement(PopupMenu, {
    label: label,
    variant: "ghost",
    items: items,
    gap: 8,
    minWidth: 220,
    itemStyle: {
      padding: '12px 14px'
    },
    style: style
  });
}
function AlertBanner({
  tone = 'info',
  title,
  children,
  style
}) {
  const tones = {
    info: {
      color: 'var(--tha-teal)',
      bg: 'var(--tha-navy-050)'
    },
    success: {
      color: 'var(--success)',
      bg: 'var(--tha-lime-050)'
    },
    warning: {
      color: 'var(--warning)',
      bg: 'var(--tha-lime-050)',
      labelColor: '#A06300' /* darkened from --warning #E08A00 (2.6:1) to clear 4.5:1 as title text on lime-050 */
    },
    danger: {
      color: 'var(--danger)',
      bg: 'var(--tha-navy-050)'
    }
  };
  const toneStyle = tones[tone] || tones.info;
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: mergeStyle({
      background: toneStyle.bg,
      borderRadius: 6,
      padding: '13px 14px',
      color: 'var(--fg-1)'
    }, style)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 14px/1.25 var(--font-sans)',
      color: toneStyle.labelColor || toneStyle.color
    }
  }, title), children ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4,
      font: '400 13px/1.45 var(--font-sans)',
      color: 'var(--fg-2)'
    }
  }, children) : null);
}
function Toast({
  tone = 'info',
  title,
  children,
  action,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: mergeStyle({
      boxSizing: 'border-box',
      width: 320,
      maxWidth: '100%',
      background: 'var(--tha-white)',
      border: '1px solid var(--border-2)',
      boxShadow: 'var(--shadow-3)',
      padding: 14,
      display: 'grid',
      gap: 8
    }, style)
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: tone,
    style: {
      justifySelf: 'start'
    }
  }, tone), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 15px/1.2 var(--font-sans)',
      color: 'var(--fg-1)'
    }
  }, title), children ? /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 13px/1.45 var(--font-sans)',
      color: 'var(--fg-2)'
    }
  }, children) : null, action ? /*#__PURE__*/React.createElement("div", null, action) : null);
}

/* Open dialogs, topmost last. Only the top one answers the keyboard, so a confirm Modal over a Drawer
   gets Tab and Escape to itself. */
const openDialogs = [];

/* A radio group is one Tab stop, whichever of its options holds it. */
const sameStop = (a, b) => a === b || Boolean(a && b && a.type === 'radio' && b.type === 'radio' && a.name && a.name === b.name);
function useFocusTrap(open, onClose) {
  const containerRef = ReactRef.useRef(null);
  const onCloseRef = ReactRef.useRef(onClose);
  /* Hosts usually pass an inline onClose, a new function on every render. Reading it from a ref keeps
     the trap from re-running, which would throw focus back to Close after each keystroke in a field. */
  onCloseRef.current = onClose;
  ReactRef.useEffect(() => {
    if (!open) return undefined;
    const node = containerRef.current;
    /* A popup closes when the dialog takes focus, and its contents go with it: return to its trigger. */
    const opener = document.activeElement || document.body;
    let popup = null;
    for (let at = opener.closest('[data-popup]'); at && !at.contains(node); at = at.parentElement.closest('[data-popup]')) popup = at;
    const dialog = {
      node,
      returnTo: popup && popup.querySelector('button, a[href], [tabindex]') || opener
    };
    /* A dialog nested in this one runs its effect first; keep it above. */
    const nested = openDialogs.findIndex(other => node.contains(other.node));
    openDialogs.splice(nested < 0 ? openDialogs.length : nested, 0, dialog);
    const isTop = () => openDialogs[openDialogs.length - 1] === dialog;
    const getFocusable = () => {
      /* A scrolling body has to be a Tab stop, or a dialog that is all text can't be scrolled by key. */
      const body = node.querySelector(':scope > [data-dialog-body]');
      if (body && body.scrollHeight > body.clientHeight) body.tabIndex = 0;else if (body) body.removeAttribute('tabindex');
      return Array.from(node.querySelectorAll('a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(item => item.tabIndex >= 0 && item.getClientRects().length > 0);
    };
    const firstStop = getFocusable()[0] || node;
    if (isTop()) firstStop.focus();
    function onKeyDown(event) {
      if (!isTop() || event.defaultPrevented) return;
      if (event.key === 'Escape') {
        event.preventDefault(); /* tells the dialog below that this one is spoken for */
        if (onCloseRef.current) onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = getFocusable();
      if (!items.length) {
        event.preventDefault();
        node.focus();
        return;
      }
      const active = document.activeElement;
      const first = items[0];
      const end = items[items.length - 1];
      const inside = node.contains(active);
      const pastEnd = inside && Boolean(end.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_FOLLOWING);
      if (event.shiftKey && (!inside || active === node || sameStop(active, first))) {
        event.preventDefault();
        (items.find(item => sameStop(item, end) && item.checked) || end).focus();
      } else if (!event.shiftKey && (!inside || pastEnd || sameStop(active, end))) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      const wasTop = isTop();
      const at = openDialogs.indexOf(dialog);
      openDialogs.splice(at, 1);
      if (wasTop) {
        if (dialog.returnTo && dialog.returnTo.focus) dialog.returnTo.focus();
      } else if (node.contains(openDialogs[at].returnTo)) {
        openDialogs[at].returnTo = dialog.returnTo; /* the opener is going away with this dialog */
      }
    };
  }, [open]);
  return containerRef;
}

/* Taller than the window: the body scrolls between a fixed header and footer. */
function Modal({
  open,
  title,
  children,
  footer,
  onClose,
  style
}) {
  const dialogRef = useFocusTrap(open, onClose);
  const titleId = ReactRef.useId();
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    role: "presentation",
    style: {
      position: 'fixed',
      inset: 0,
      boxSizing: 'border-box',
      background: 'rgba(14,28,43,.46)',
      display: 'grid',
      placeItems: 'center',
      padding: 24,
      overflowY: 'auto',
      zIndex: 50
    }
  }, /*#__PURE__*/React.createElement("section", {
    ref: dialogRef,
    tabIndex: -1,
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": titleId,
    style: mergeStyle({
      '--focus-ring': 'var(--tha-navy)',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      width: 'min(560px, 100%)',
      maxHeight: 'calc(100vh - 48px)',
      background: 'var(--tha-white)',
      border: '1px solid var(--border-2)',
      boxShadow: 'var(--shadow-3)'
    }, style)
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      flex: 'none',
      display: 'flex',
      justifyContent: 'space-between',
      gap: 16,
      padding: '18px 20px',
      borderBottom: '1px solid var(--border-2)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    id: titleId,
    style: {
      margin: 0,
      font: '700 20px/1.2 var(--font-sans)',
      color: 'var(--fg-1)'
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    "aria-label": "Close",
    style: {
      flex: 'none',
      width: 32,
      height: 32,
      border: 0,
      background: 'var(--tha-navy-050)',
      color: 'var(--fg-1)',
      cursor: 'pointer',
      font: '700 18px/1 var(--font-sans)'
    }
  }, "x")), /*#__PURE__*/React.createElement("div", {
    "data-dialog-body": "",
    style: {
      padding: 20,
      minHeight: 0,
      overflowY: 'auto'
    }
  }, children), footer ? /*#__PURE__*/React.createElement("footer", {
    style: {
      flex: 'none',
      display: 'flex',
      justifyContent: 'flex-end',
      flexWrap: 'wrap',
      gap: 10,
      padding: '14px 20px',
      borderTop: '1px solid var(--border-2)'
    }
  }, footer) : null));
}

/* Fixed to the window like the popups. The gap to the trigger is padding, so the pointer can cross it
   onto the tooltip. */
function Tooltip({
  label,
  children,
  style
}) {
  const [open, setOpen] = ReactRef.useState(false);
  const tipId = ReactRef.useId();
  const rootRef = ReactRef.useRef(null);
  const tipRef = ReactRef.useRef(null);
  usePlacement(open, () => {
    const tip = tipRef.current;
    if (!rootRef.current || !tip) return;
    const root = rootRef.current.getBoundingClientRect();
    const {
      width,
      height
    } = tip.getBoundingClientRect();
    const edge = document.documentElement.clientWidth - 8;
    moveTo(tip, Math.max(8, Math.min(root.left + (root.width - width) / 2, edge - width)), root.top >= height ? root.top - height : root.bottom);
  }, tipRef);
  ReactRef.useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = event => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [open]);
  const trigger = ReactRef.isValidElement(children) ? ReactRef.cloneElement(children, {
    'aria-describedby': [children.props['aria-describedby'], tipId].filter(Boolean).join(' ')
  }) : children;
  return /*#__PURE__*/React.createElement("span", {
    ref: rootRef,
    style: mergeStyle({
      position: 'relative',
      display: 'inline-flex'
    }, style),
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false)
  }, trigger, /*#__PURE__*/React.createElement("span", {
    ref: tipRef,
    id: tipId,
    role: "tooltip",
    style: {
      display: open ? 'block' : 'none',
      position: 'fixed',
      transition: 'none',
      maxWidth: 'calc(100vw - 16px)',
      boxSizing: 'border-box',
      padding: '8px 0',
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      background: 'var(--tha-navy)',
      color: 'var(--tha-white)',
      padding: '7px 9px',
      font: '600 12px/1.2 var(--font-sans)',
      width: 'max-content',
      maxWidth: '100%',
      boxSizing: 'border-box'
    }
  }, label)));
}
function Popover({
  trigger,
  title,
  children,
  style
}) {
  const {
    open,
    setOpen,
    rootProps,
    panelRef,
    panelStyle
  } = usePopup(8);
  const titleId = ReactRef.useId();
  return /*#__PURE__*/React.createElement("span", _extends({}, rootProps, {
    style: mergeStyle({
      position: 'relative',
      display: 'inline-flex'
    }, style)
  }), /*#__PURE__*/React.createElement("span", {
    onClick: () => setOpen(!open)
  }, ReactRef.isValidElement(trigger) ? ReactRef.cloneElement(trigger, {
    'aria-expanded': open
  }) : trigger), open ?
  /*#__PURE__*/
  /* tabIndex -1: pressing the text keeps focus in here, so Escape still closes it */
  React.createElement("section", {
    ref: panelRef,
    tabIndex: -1,
    role: "group",
    "aria-labelledby": title ? titleId : undefined,
    style: mergeStyle(panelStyle, {
      width: 260,
      padding: 14
    })
  }, title ? /*#__PURE__*/React.createElement("div", {
    id: titleId,
    style: {
      font: '700 14px/1.2 var(--font-sans)',
      color: 'var(--fg-1)',
      marginBottom: 8
    }
  }, title) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 13px/1.45 var(--font-sans)',
      color: 'var(--fg-2)'
    }
  }, children)) : null);
}
function DataTable({
  columns = [],
  rows = [],
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: mergeStyle({
      overflowX: 'auto',
      border: '1px solid var(--border-2)',
      background: 'var(--bg-2)'
    }, style)
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      minWidth: 560
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map(column => /*#__PURE__*/React.createElement("th", {
    key: column.key,
    scope: "col",
    style: {
      textAlign: 'left',
      padding: '11px 12px',
      borderBottom: '1px solid var(--border-2)',
      background: 'var(--tha-navy-050)',
      font: '700 11px/1 var(--font-sans)',
      letterSpacing: 'var(--track-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--fg-2)'
    }
  }, column.label)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((row, index) => /*#__PURE__*/React.createElement("tr", {
    key: row.id || index
  }, columns.map(column => /*#__PURE__*/React.createElement("td", {
    key: column.key,
    style: {
      padding: '12px',
      borderBottom: index < rows.length - 1 ? '1px solid var(--border-3)' : 0,
      font: '400 13px/1.35 var(--font-sans)',
      color: 'var(--fg-1)'
    }
  }, row[column.key])))))));
}
function DataList({
  items = [],
  style
}) {
  return /*#__PURE__*/React.createElement("dl", {
    style: mergeStyle({
      display: 'grid',
      gridTemplateColumns: 'minmax(120px, .7fr) 1fr',
      gap: 0,
      margin: 0,
      border: '1px solid var(--border-2)',
      background: 'var(--bg-2)'
    }, style)
  }, items.map((item, index) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: item.label
  }, /*#__PURE__*/React.createElement("dt", {
    style: {
      padding: '11px 12px',
      borderBottom: index < items.length - 1 ? '1px solid var(--border-3)' : 0,
      font: '700 12px/1.25 var(--font-sans)',
      color: 'var(--fg-2)'
    }
  }, item.label), /*#__PURE__*/React.createElement("dd", {
    style: {
      margin: 0,
      padding: '11px 12px',
      borderBottom: index < items.length - 1 ? '1px solid var(--border-3)' : 0,
      font: '500 13px/1.35 var(--font-sans)',
      color: 'var(--fg-1)'
    }
  }, item.value))));
}
function Avatar({
  name,
  src,
  size = 36,
  style
}) {
  const initials = String(name || '').split(' ').filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  return src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name || '',
    style: mergeStyle({
      flex: 'none',
      width: size,
      height: size,
      borderRadius: 'var(--radius-pill)',
      objectFit: 'cover',
      border: '1px solid var(--border-2)'
    }, style)
  }) : /*#__PURE__*/React.createElement("span", {
    role: "img",
    "aria-label": name || 'No name',
    style: mergeStyle({
      flex: 'none',
      width: size,
      height: size,
      borderRadius: 'var(--radius-pill)',
      display: 'inline-grid',
      placeItems: 'center',
      background: 'var(--tha-navy)',
      color: 'var(--tha-lime)',
      font: '700 12px/1 var(--font-sans)'
    }, style)
  }, initials);
}
function Badge({
  tone = 'neutral',
  children,
  style
}) {
  const tones = {
    neutral: {
      color: 'var(--tha-navy)',
      bg: 'var(--tha-navy-050)',
      border: 'var(--border-2)'
    },
    info: {
      color: 'var(--tha-teal)',
      bg: 'var(--tha-navy-050)',
      border: 'var(--tha-teal)'
    },
    success: {
      color: 'var(--success)',
      bg: 'var(--tha-lime-050)',
      border: 'var(--success)'
    },
    warning: {
      color: 'var(--tha-navy)',
      bg: 'var(--warning)',
      border: 'var(--warning)'
    },
    danger: {
      color: 'var(--danger)',
      bg: 'var(--tha-navy-050)',
      border: 'var(--danger)'
    },
    accent: {
      color: 'var(--tha-navy)',
      bg: 'var(--tha-lime)',
      border: 'var(--tha-lime)'
    }
  };
  const toneStyle = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: mergeStyle({
      display: 'inline-flex',
      alignItems: 'center',
      minHeight: 24,
      padding: '5px 8px',
      border: `1px solid ${toneStyle.border}`,
      borderRadius: 'var(--radius-pill)',
      background: toneStyle.bg,
      color: toneStyle.color,
      font: '700 11px/1 var(--font-sans)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--track-wide)'
    }, style)
  }, children);
}
function Divider({
  label,
  style
}) {
  const rule = {
    flex: 1,
    height: 1,
    background: 'var(--border-2)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: mergeStyle({
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      color: 'var(--fg-2)',
      font: '700 11px/1 var(--font-sans)',
      letterSpacing: 'var(--track-eyebrow)',
      textTransform: 'uppercase'
    }, style)
  }, /*#__PURE__*/React.createElement("span", {
    style: rule
  }), label ? /*#__PURE__*/React.createElement("span", null, label) : null, label ? /*#__PURE__*/React.createElement("span", {
    style: rule
  }) : null);
}
function Accordion({
  items = [],
  defaultOpen = 0,
  style
}) {
  const [open, setOpen] = ReactRef.useState(defaultOpen);
  return /*#__PURE__*/React.createElement("div", {
    style: mergeStyle({
      border: '1px solid var(--border-2)',
      background: 'var(--bg-2)'
    }, style)
  }, items.map((item, index) => /*#__PURE__*/React.createElement("section", {
    key: item.title,
    style: {
      borderBottom: index < items.length - 1 ? '1px solid var(--border-3)' : 0
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-expanded": open === index,
    onClick: () => setOpen(open === index ? -1 : index),
    style: {
      width: '100%',
      padding: '14px 16px',
      border: 0,
      background: 'transparent',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      font: '700 14px/1.2 var(--font-sans)',
      color: 'var(--fg-1)',
      cursor: 'pointer'
    }
  }, item.title, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, open === index ? '-' : '+')), open === index ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px 16px',
      font: '400 13px/1.5 var(--font-sans)',
      color: 'var(--fg-2)'
    }
  }, item.content) : null)));
}
function Drawer({
  open,
  title,
  children,
  onClose,
  side = 'right',
  style
}) {
  const drawerRef = useFocusTrap(open, onClose);
  const titleId = ReactRef.useId();
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    role: "presentation",
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(14,28,43,.32)',
      zIndex: 45
    }
  }, /*#__PURE__*/React.createElement("aside", {
    ref: drawerRef,
    tabIndex: -1,
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": titleId,
    style: mergeStyle({
      '--focus-ring': 'var(--tha-navy)',
      boxSizing: 'border-box',
      position: 'absolute',
      top: 0,
      bottom: 0,
      [side]: 0,
      width: 'min(380px, 92vw)',
      overflowY: 'auto',
      background: 'var(--tha-white)',
      borderLeft: side === 'right' ? '1px solid var(--border-2)' : 0,
      borderRight: side === 'left' ? '1px solid var(--border-2)' : 0,
      boxShadow: 'var(--shadow-3)',
      padding: 20
    }, style)
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 16,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("h2", {
    id: titleId,
    style: {
      margin: 0,
      font: '700 20px/1.2 var(--font-sans)',
      color: 'var(--fg-1)'
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    "aria-label": "Close",
    style: {
      flex: 'none',
      width: 32,
      height: 32,
      border: 0,
      background: 'var(--tha-navy-050)',
      color: 'var(--fg-1)',
      cursor: 'pointer',
      font: '700 18px/1 var(--font-sans)'
    }
  }, "x")), children));
}
function Menu({
  label = 'Actions',
  items = [],
  style
}) {
  return /*#__PURE__*/React.createElement(PopupMenu, {
    label: label,
    variant: "neutral",
    items: items,
    gap: 6,
    minWidth: 180,
    itemStyle: {
      padding: '11px 12px'
    },
    style: style
  });
}

/* Without a visible label, pass aria-label so the bar has a name. */
function ProgressBar({
  value = 0,
  max = 100,
  label,
  'aria-label': ariaLabel,
  style
}) {
  const labelId = ReactRef.useId();
  const pct = Math.max(0, Math.min(100, Math.round(value / max * 100)));
  return /*#__PURE__*/React.createElement("div", {
    style: mergeStyle({
      display: 'grid',
      gap: 8
    }, style)
  }, label ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      font: '600 12px/1 var(--font-sans)',
      color: 'var(--fg-2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    id: labelId
  }, label), /*#__PURE__*/React.createElement("span", null, pct, "%")) : null, /*#__PURE__*/React.createElement("div", {
    role: "progressbar",
    "aria-label": label ? undefined : ariaLabel || 'Progress',
    "aria-labelledby": label ? labelId : undefined,
    "aria-valuenow": value,
    "aria-valuemin": 0,
    "aria-valuemax": max,
    style: {
      height: 8,
      background: 'var(--tha-navy-100)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${pct}%`,
      height: '100%',
      background: 'var(--tha-navy)'
    }
  })));
}
function Spinner({
  label = 'Loading',
  size = 24,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    role: "status",
    "aria-label": label,
    style: mergeStyle({
      display: 'inline-grid',
      placeItems: 'center',
      width: size,
      height: size
    }, style)
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: size,
      height: size,
      border: '3px solid var(--tha-navy-100)',
      borderTopColor: 'var(--tha-navy)',
      borderRadius: 'var(--radius-pill)',
      animation: 'tha-spin 900ms linear infinite'
    }
  }));
}
function Skeleton({
  lines = 3,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: mergeStyle({
      display: 'grid',
      gap: 8
    }, style)
  }, Array.from({
    length: lines
  }, (_, index) => /*#__PURE__*/React.createElement("span", {
    key: index,
    style: {
      height: 12,
      width: index === lines - 1 ? '64%' : '100%',
      background: 'var(--tha-navy-100)',
      display: 'block'
    }
  })));
}
Object.assign(__ds_scope, { AppButton, TextField, TextareaField, SelectField, DateField, FileField, SliderField, Checkbox, RadioGroup, Toggle, Tabs, Breadcrumbs, Pagination, Sidebar, MobileMenu, AlertBanner, Toast, Modal, Tooltip, Popover, DataTable, DataList, Avatar, Badge, Divider, Accordion, Drawer, Menu, ProgressBar, Spinner, Skeleton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/AppUI.jsx", error: String((e && e.message) || e) }); }

__ds_ns.AppButton = __ds_scope.AppButton;

__ds_ns.TextField = __ds_scope.TextField;

__ds_ns.TextareaField = __ds_scope.TextareaField;

__ds_ns.SelectField = __ds_scope.SelectField;

__ds_ns.DateField = __ds_scope.DateField;

__ds_ns.FileField = __ds_scope.FileField;

__ds_ns.SliderField = __ds_scope.SliderField;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.RadioGroup = __ds_scope.RadioGroup;

__ds_ns.Toggle = __ds_scope.Toggle;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Breadcrumbs = __ds_scope.Breadcrumbs;

__ds_ns.Pagination = __ds_scope.Pagination;

__ds_ns.Sidebar = __ds_scope.Sidebar;

__ds_ns.MobileMenu = __ds_scope.MobileMenu;

__ds_ns.AlertBanner = __ds_scope.AlertBanner;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Modal = __ds_scope.Modal;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Popover = __ds_scope.Popover;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.DataList = __ds_scope.DataList;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Divider = __ds_scope.Divider;

__ds_ns.Accordion = __ds_scope.Accordion;

__ds_ns.Drawer = __ds_scope.Drawer;

__ds_ns.Menu = __ds_scope.Menu;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.Spinner = __ds_scope.Spinner;

__ds_ns.Skeleton = __ds_scope.Skeleton;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.CTABand = __ds_scope.CTABand;

__ds_ns.CaseStudyGrid = __ds_scope.CaseStudyGrid;

__ds_ns.Circle = __ds_scope.Circle;

__ds_ns.Em = __ds_scope.Em;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.Hero = __ds_scope.Hero;

__ds_ns.Nav = __ds_scope.Nav;

__ds_ns.PaletteStrip = __ds_scope.PaletteStrip;

__ds_ns.QuoteBlock = __ds_scope.QuoteBlock;

__ds_ns.StorylineDivider = __ds_scope.StorylineDivider;

__ds_ns.Scribble = __ds_scope.Scribble;

__ds_ns.Services = __ds_scope.Services;

__ds_ns.StatsStrip = __ds_scope.StatsStrip;

})();
