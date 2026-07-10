/**
 * 1) Deletes known-unused rasters (safe list).
 * 2) Deletes unreferenced PNG/JPG under src/assets/img (full scan of src tree).
 * 3) Converts remaining PNG/JPG to WebP alongside originals (<picture> / image-set use WebP first).
 * 4) Patches HTML: <img> → <picture> + webp source; inline background-image → image-set().
 */
import sharp from 'sharp';
import * as cheerio from 'cheerio';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const srcDir = path.join(root, 'src');
const imgRoot = path.join(srcDir, 'assets', 'img');

const SOURCE_EXT = new Set(['.html', '.js', '.mjs', '.scss', '.css', '.json', '.txt', '.md']);

/** Only delete first if still unused; relative to assets/img */
const SAFE_DELETE_REL = [
  'core-img/logo-two.png',
  'core-img/logo-light.png',
  'seaflow-home-1/team-1.png',
  'seaflow-home-1/team-2.png',
  'seaflow-home-1/team-3.png',
  'seaflow-home-1/team-4.png',
  'seaflow-home-1/team-5.png',
  'seaflow-home-1/team-6.png',
  'seaflow-home-1/faq-shape-2.png',
];

let cachedSourceFiles = null;
let cachedConcat = null;

function walkFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    if (name === 'node_modules' || name === 'dist') continue;
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

function getSourceFiles() {
  if (!cachedSourceFiles) {
    cachedSourceFiles = walkFiles(srcDir).filter((f) => SOURCE_EXT.has(path.extname(f).toLowerCase()));
  }
  return cachedSourceFiles;
}

function getConcatSources() {
  if (cachedConcat == null) {
    const parts = [];
    for (const file of getSourceFiles()) {
      try {
        parts.push(fs.readFileSync(file, 'utf8'));
      } catch {
        /* skip */
      }
    }
    cachedConcat = parts.join('\n');
  }
  return cachedConcat;
}

/** True if any source file references this file under assets/img (HTML paths or tripPhoto('file') in home/). */
function isPathReferenced(relPosix) {
  const blob = getConcatSources();
  const n1 = `assets/img/${relPosix}`;
  const n2 = n1.replace(/ /g, '%20');
  if (blob.includes(n1) || blob.includes(n2)) return true;

  if (relPosix.startsWith('home/')) {
    const inner = relPosix.slice('home/'.length);
    const re = new RegExp(
      `tripPhoto\\(\\s*['"]${inner.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]\\s*\\)`,
      'm'
    );
    if (re.test(blob)) return true;
  }
  return false;
}

function toWebpPath(urlPath) {
  return urlPath.replace(/\.(png|jpe?g)$/i, '.webp');
}

function mimeForFallback(urlPath) {
  return /\.jpe?g$/i.test(urlPath) ? 'image/jpeg' : 'image/png';
}

function patchStyleBackgrounds(style) {
  if (!style || !style.includes('background-image')) return style;
  if (style.includes('image-set(')) return style;
  return style.replace(
    /background-image\s*:\s*url\(\s*(['"]?)([^'")]+?)\1\s*\)/gi,
    (full, quote, urlPath) => {
      if (!/\.(png|jpe?g)$/i.test(urlPath)) return full;
      if (!urlPath.includes('assets/img')) return full;
      const webp = toWebpPath(urlPath);
      const mime = mimeForFallback(urlPath);
      return `background-image: image-set(url(${quote}${webp}${quote}) type('image/webp'), url(${quote}${urlPath}${quote}) type('${mime}'))`;
    }
  );
}

function patchHtmlFile(filePath) {
  let raw = fs.readFileSync(filePath, 'utf8');
  const $ = cheerio.load(raw, { decodeEntities: false });

  $('img').each((_, el) => {
    const $img = $(el);
    const src = $img.attr('src');
    if (!src || /^(https?:|data:)/i.test(src)) return;
    if (!/\.(png|jpe?g)$/i.test(src)) return;
    if (!src.includes('assets/img')) return;

    const webp = toWebpPath(src);

    if ($img.parent().is('picture')) {
      let $src = $img.parent().children('source[type="image/webp"]').first();
      if (!$src.length) {
        $src = $('<source type="image/webp">');
        $img.before($src);
      }
      $src.attr('srcset', webp);
      return;
    }

    $img.wrap('<picture></picture>');
    $img.before(`<source srcset="${webp}" type="image/webp">`);
  });

  $('[style]').each((_, el) => {
    const $el = $(el);
    const st = $el.attr('style');
    if (!st) return;
    const next = patchStyleBackgrounds(st);
    if (next !== st) $el.attr('style', next);
  });

  let out = $.html();
  if (out == null) out = raw;
  if (/^\s*<!DOCTYPE/i.test(raw) && !/^\s*<!DOCTYPE/i.test(out)) {
    const m = raw.match(/^\s*<!DOCTYPE[^>]*>/i);
    if (m) out = m[0] + '\n' + out;
  }
  fs.writeFileSync(filePath, out, 'utf8');
}

async function convertToWebp(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!['.png', '.jpg', '.jpeg'].includes(ext)) return;
  const outPath = filePath.replace(/\.(png|jpe?g)$/i, '.webp');

  try {
    if (fs.existsSync(outPath)) {
      const stOut = fs.statSync(outPath);
      const stIn = fs.statSync(filePath);
      if (stOut.mtimeMs >= stIn.mtimeMs) return;
    }
    const pipeline = sharp(filePath);
    const meta = await pipeline.metadata();
    const hasAlpha = meta.hasAlpha === true;

    if (ext === '.png' && hasAlpha) {
      await pipeline.webp({ quality: 92, alphaQuality: 92, effort: 5 }).toFile(outPath);
    } else if (ext === '.png') {
      await pipeline.webp({ quality: 90, effort: 5 }).toFile(outPath);
    } else {
      await pipeline.webp({ quality: 88, effort: 5 }).toFile(outPath);
    }
  } catch (e) {
    console.warn('Skip convert (read error):', path.relative(root, filePath), e.message);
  }
}

async function main() {
  console.log('Phase 1: safe deletes…');
  for (const rel of SAFE_DELETE_REL) {
    const full = path.join(imgRoot, ...rel.split('/'));
    if (!fs.existsSync(full)) continue;
    if (isPathReferenced(rel.replace(/\\/g, '/'))) {
      console.warn('Skip delete (still referenced):', rel);
      continue;
    }
    fs.unlinkSync(full);
    console.log('Deleted:', rel);
  }

  console.log('Phase 2: orphan rasters…');
  const rasterFiles = walkFiles(imgRoot).filter((f) => /\.(png|jpe?g|jpeg)$/i.test(f));
  for (const f of rasterFiles) {
    const rel = path.relative(imgRoot, f).split(path.sep).join('/');
    if (isPathReferenced(rel)) continue;
    try {
      fs.unlinkSync(f);
      const w = f.replace(/\.(png|jpe?g)$/i, '.webp');
      if (fs.existsSync(w)) fs.unlinkSync(w);
      console.log('Deleted orphan:', rel);
    } catch (e) {
      console.warn('Could not delete orphan:', rel, e.message);
    }
  }

  console.log('Phase 3: WebP encode…');
  const remaining = walkFiles(imgRoot).filter((file) => /\.(png|jpe?g|jpeg)$/i.test(file));
  for (const f of remaining) {
    const rel = path.relative(imgRoot, f).split(path.sep).join('/');
    await convertToWebp(f);
    console.log('WebP ok:', rel);
  }

  console.log('Phase 4: patch HTML…');
  const htmlFiles = walkFiles(srcDir).filter(
    (f) => f.endsWith('.html') && !f.includes('.template.')
  );
  for (const f of htmlFiles) {
    patchHtmlFile(f);
    console.log('HTML:', path.relative(root, f));
  }

  const templates = walkFiles(path.join(srcDir, 'scripts')).filter((f) => f.endsWith('.template.html'));
  for (const f of templates) {
    patchHtmlFile(f);
    console.log('Template:', path.relative(root, f));
  }

  console.log('Done.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
