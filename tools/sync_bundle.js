#!/usr/bin/env node
/* Rebuild _ds_bundle.js from its sources: the ui_kits components, and the emoji, deck-stage and image-slot scripts.
 *
 *   node tools/sync_bundle.js           rewrite _ds_bundle.js
 *   node tools/sync_bundle.js --check   change nothing; exit 1 if the bundle is out of date
 *
 * The original compiler left with the author's Claude Design account, and the hand-kept bundle fell
 * behind the JSX: 22 of its 46 components rendered differently from their sources. This does only the
 * mechanical part, with the Babel already in vendor/. It leaves the rest of the bundle as it is: the
 * header line, and the header's sourceHashes, which still describe the compiler's last run.
 *
 * Needs Node, nothing to install. A new component file must be added to SOURCES, after the files it
 * imports, and its exports to the header's component list.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BUNDLE = path.join(ROOT, '_ds_bundle.js');
const SOURCES = [
  'website/Button', 'website/Circle', 'website/Em', 'website/Eyebrow', 'website/CTABand',
  'website/CaseStudyGrid', 'website/Footer', 'website/Hero', 'website/Nav', 'website/PaletteStrip',
  'website/QuoteBlock', 'website/Scribble', 'website/Services', 'website/StatsStrip', 'app/AppUI',
].map(name => `ui_kits/${name}.jsx`);

/* Plain scripts, bundled as they are. They stand before the components, in this order. */
const SCRIPTS = ['assets/emoji/fluent-emoji.js', 'slides/deck-stage.js', 'slides/image-slot.js'];

const Babel = require(path.join(ROOT, 'vendor', 'babel.min.js'));

/* Name the file and line that is wrong. Node alone would print 3 MB of Babel's code first. */
process.on('uncaughtException', e => { console.error(`${e.name}: ${e.message}`); process.exit(1); });

/* Git on Windows writes other line endings; they are not a change. */
const read = file => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');

/* import { X } from './X.jsx' -> read X from the shared scope; export function X -> function X */
function moduleToScope({ types: t }) {
  return {
    visitor: {
      Program(program, state) {
        const names = [];
        program.get('body').forEach(node => {
          if (node.isImportDeclaration()) {
            node.get('specifiers').forEach(spec => {
              const { local, imported } = spec.node;
              program.scope.getBinding(local.name).referencePaths.forEach(ref => {
                const target = ref.isJSXIdentifier()
                  ? t.jsxMemberExpression(t.jsxIdentifier('__ds_scope'), t.jsxIdentifier(imported.name))
                  : t.memberExpression(t.identifier('__ds_scope'), t.identifier(imported.name));
                ref.replaceWith(target);
              });
              program.scope.getBinding(local.name).constantViolations.forEach(() => {
                throw new Error(`${local.name} is reassigned`);
              });
            });
            /* a closing tag is not a reference, so rename it to match its opening tag */
            program.traverse({
              JSXElement(el) {
                if (el.node.closingElement) el.node.closingElement.name = t.cloneNode(el.node.openingElement.name);
              },
            });
            node.remove();
          } else if (node.isExportNamedDeclaration() && node.node.declaration) {
            names.push(node.node.declaration.id.name);
            node.replaceWith(node.node.declaration);
          } else if (node.isExportDeclaration()) {
            throw new Error('only "export function X" is supported');
          }
        });
        state.file.metadata.exportedNames = names;
      },
    },
  };
}

function compile(file) {
  const source = read(path.join(ROOT, file));
  const { code, metadata } = Babel.transform(source, {
    filename: file,
    presets: [['react', { runtime: 'classic' }]],
    plugins: [moduleToScope],
    sourceType: 'module',
    comments: true,
  });
  const names = metadata.exportedNames;
  return {
    names,
    text: `// ${file}\ntry { (() => {\n${code.trim()}\nObject.assign(__ds_scope, { ${names.join(', ')} });\n})(); } catch (e) { __ds_ns.__errors.push({ path: ${JSON.stringify(file)}, error: String((e && e.message) || e) }); }\n`,
  };
}

function compileScript(file) {
  const { code } = Babel.transform(read(path.join(ROOT, file)), { filename: file, sourceType: 'script', comments: true });
  return `// ${file}\ntry { (() => {\n${code.trim()}\n})(); } catch (e) { __ds_ns.__errors.push({ path: ${JSON.stringify(file)}, error: String((e && e.message) || e) }); }\n`;
}

const before = read(BUNDLE);
const start = before.indexOf(`// ${SCRIPTS[0]}\n`);
const end = before.indexOf('\n__ds_ns.', start);  /* first line of the export list */
if (start < 0 || end < 0) throw new Error('_ds_bundle.js does not have the expected layout');

const modules = SOURCES.map(compile);
const exported = before.slice(end);
modules.flatMap(m => m.names).forEach(name => {
  if (!exported.includes(`__ds_ns.${name} = __ds_scope.${name};`)) throw new Error(`${name} is not in the bundle's export list`);
});

const after = before.slice(0, start) + [...SCRIPTS.map(compileScript), ...modules.map(m => m.text)].join('\n') + exported;
if (after === before) {
  console.log('_ds_bundle.js matches its sources');
} else if (process.argv.includes('--check')) {
  console.error('_ds_bundle.js is out of date: run node tools/sync_bundle.js');
  process.exit(1);
} else {
  fs.writeFileSync(BUNDLE, after);
  console.log(`_ds_bundle.js: ${SCRIPTS.length + SOURCES.length} files, ${modules.flatMap(m => m.names).length} components`);
}
