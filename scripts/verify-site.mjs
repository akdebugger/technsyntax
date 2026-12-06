import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:/Users/KHANA/.gemini/antigravity/scratch/technsyntax-website';
const DIST = path.join(ROOT, 'dist');
const PUBLIC_IMAGES = path.join(ROOT, 'public/images');
const N8N_DIR = path.join(ROOT, 'n8n');

let failures = [];

function walk(dir, extFilter) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walk(full, extFilter));
    } else if (!extFilter || extFilter(full)) {
      results.push(full);
    }
  }
  return results;
}

// 1. Check all images < 150KB
const imageFiles = walk(PUBLIC_IMAGES, (f) => /\.(webp|jpg|jpeg|png)$/i.test(f));
for (const img of imageFiles) {
  const size = fs.statSync(img).size;
  if (size > 150 * 1024) {
    failures.push(`Image exceeds 150KB: ${img} (${(size / 1024).toFixed(1)}KB)`);
  }
}

// 2. Check all n8n JSON files parse cleanly
for (const f of fs.readdirSync(N8N_DIR).filter((n) => n.endsWith('.json'))) {
  try {
    JSON.parse(fs.readFileSync(path.join(N8N_DIR, f), 'utf8'));
  } catch (e) {
    failures.push(`Invalid JSON in n8n/${f}: ${e.message}`);
  }
}

// 3. Verify all built HTML pages
const htmlFiles = walk(DIST, (f) => f.endsWith('.html'));
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(DIST, file);

  if (!/<title>.+<\/title>/i.test(html)) failures.push(`${rel}: missing <title>`);
  if (!/<meta name="description" content="[^"]+"/i.test(html)) failures.push(`${rel}: missing meta description`);
  if (!/<link rel="canonical" href="https:\/\/technsyntax\.site/i.test(html)) failures.push(`${rel}: missing canonical URL`);
  if (!/<h1[\s>]/i.test(html)) failures.push(`${rel}: missing <h1>`);

  // Validate JSON-LD scripts
  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) failures.push(`${rel}: missing JSON-LD`);
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      failures.push(`${rel}: invalid JSON-LD (${e.message})`);
    }
  }

  // Validate <img> tags have alt, width, height
  const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)];
  for (const m of imgTags) {
    const tag = m[0];
    if (!/\balt="/i.test(tag)) failures.push(`${rel}: <img> missing alt: ${tag}`);
    if (!/\bwidth="/i.test(tag) || !/\bheight="/i.test(tag)) {
      failures.push(`${rel}: <img> missing width/height: ${tag}`);
    }
  }

  // Validate internal href / src / srcset targets exist in dist
  const attrMatches = [...html.matchAll(/\b(?:href|src|srcset)="(\/[^"#?]*)(?:[#?][^"]*)?"/gi)];
  for (const m of attrMatches) {
    const urlPath = m[1];
    if (urlPath === '/') continue;
    const directFile = path.join(DIST, urlPath);
    const dirIndex = path.join(DIST, urlPath, 'index.html');
    const htmlFile = path.join(DIST, `${urlPath}.html`);
    if (!fs.existsSync(directFile) && !fs.existsSync(dirIndex) && !fs.existsSync(htmlFile)) {
      failures.push(`${rel}: broken internal link or asset: ${urlPath}`);
    }
  }

  // Legal review check
  if (['privacy\\index.html', 'terms\\index.html', 'cookies\\index.html', 'privacy/index.html', 'terms/index.html', 'cookies/index.html'].includes(rel)) {
    if (!/reviewed by a legal professional before launch/i.test(html)) {
      failures.push(`${rel}: missing legal review notice`);
    }
  }
}

// 4. Verify sitemap.xml, robots.txt, llms.txt, PDF
for (const reqFile of ['sitemap.xml', 'robots.txt', 'llms.txt', 'downloads/ai-automation-checklist.pdf']) {
  if (!fs.existsSync(path.join(DIST, reqFile))) {
    failures.push(`Missing output file: dist/${reqFile}`);
  }
}

console.log(`Checked ${htmlFiles.length} HTML pages, ${imageFiles.length} images, and n8n JSON files.`);
if (failures.length > 0) {
  console.error('FAILURES:\n' + failures.map((f) => ' - ' + f).join('\n'));
  process.exit(1);
}
console.log('ALL CHECKS PASSED WITH 0 FAILURES.');
