import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import PDFDocument from 'pdfkit';

const ARTIFACT_DIR = 'C:/Users/KHANA/.gemini/antigravity/brain/e29b5c9a-f0ae-4941-9c18-a0ab9e184bc6';
const PUBLIC_DIR = 'C:/Users/KHANA/.gemini/antigravity/scratch/technsyntax-website/public';
const LOGO_PATH = path.join(PUBLIC_DIR, 'brand/technsyntax-logo.png');
const MAX_BYTES = 148 * 1024; // Strictly under 150 KB

function findArtifact(prefix) {
  const files = fs.readdirSync(ARTIFACT_DIR);
  const match = files.find((f) => f.startsWith(prefix) && f.endsWith('.jpg'));
  return match ? path.join(ARTIFACT_DIR, match) : null;
}

async function writeOptimizedPair(inputBufferOrPath, outBaseNoExt, width, height, fit = 'cover') {
  fs.mkdirSync(path.dirname(outBaseNoExt), { recursive: true });

  // WebP optimization under 150 KB
  let webpQuality = 82;
  let webpBuf;
  while (webpQuality >= 35) {
    webpBuf = await sharp(inputBufferOrPath)
      .resize(width, height, { fit, position: 'centre' })
      .webp({ quality: webpQuality, effort: 5 })
      .toBuffer();
    if (webpBuf.length <= MAX_BYTES) break;
    webpQuality -= 8;
  }
  fs.writeFileSync(`${outBaseNoExt}.webp`, webpBuf);

  // JPEG fallback under 150 KB
  let jpgQuality = 82;
  let jpgBuf;
  while (jpgQuality >= 35) {
    jpgBuf = await sharp(inputBufferOrPath)
      .resize(width, height, { fit, position: 'centre' })
      .jpeg({ quality: jpgQuality, mozjpeg: true })
      .toBuffer();
    if (jpgBuf.length <= MAX_BYTES) break;
    jpgQuality -= 8;
  }
  fs.writeFileSync(`${outBaseNoExt}.jpg`, jpgBuf);

  console.log(
    `Saved ${path.basename(outBaseNoExt)}: webp=${(webpBuf.length / 1024).toFixed(1)}KB, jpg=${(jpgBuf.length / 1024).toFixed(1)}KB`
  );
}

function makeVectorSvg(kind, width, height) {
  const commonDefs = `
    <defs>
      <radialGradient id="bgGlow" cx="50%" cy="45%" r="65%">
        <stop offset="0%" stop-color="#0C2A57"/>
        <stop offset="100%" stop-color="#040F21"/>
      </radialGradient>
      <linearGradient id="blueCyan" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#1E90FF"/>
        <stop offset="100%" stop-color="#19D3FF"/>
      </linearGradient>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#bgGlow)"/>
    <g stroke="#16335F" stroke-width="1" opacity="0.55">
      ${Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${Math.round((height / 10) * i)}" x2="${width}" y2="${Math.round((height / 10) * i)}"/>`).join('')}
      ${Array.from({ length: 12 }, (_, i) => `<line x1="${Math.round((width / 12) * i)}" y1="0" x2="${Math.round((width / 12) * i)}" y2="${height}"/>`).join('')}
    </g>
  `;

  if (kind === 'process-audit') {
    return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      ${commonDefs}
      <circle cx="400" cy="300" r="180" fill="none" stroke="#1E90FF" stroke-width="2" stroke-dasharray="8 8" opacity="0.7"/>
      <circle cx="400" cy="300" r="120" fill="#081B3A" stroke="#19D3FF" stroke-width="3"/>
      <path d="M220 300 H580 M400 120 V480" stroke="#1E90FF" stroke-width="1.5" opacity="0.45"/>
      <rect x="330" y="245" width="140" height="22" rx="11" fill="#1E90FF" opacity="0.85"/>
      <rect x="330" y="285" width="105" height="22" rx="11" fill="#19D3FF" opacity="0.9"/>
      <rect x="330" y="325" width="125" height="22" rx="11" fill="#1E90FF" opacity="0.6"/>
      <circle cx="490" cy="215" r="20" fill="#19D3FF" opacity="0.25" stroke="#19D3FF" stroke-width="2"/>
    </svg>`);
  }

  if (kind === 'process-support') {
    return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      ${commonDefs}
      <circle cx="400" cy="300" r="190" fill="none" stroke="#1E90FF" stroke-width="2" opacity="0.45"/>
      <circle cx="400" cy="300" r="135" fill="none" stroke="#19D3FF" stroke-width="3" stroke-dasharray="18 10"/>
      <polygon points="400,190 495,245 495,355 400,410 305,355 305,245" fill="#081B3A" stroke="url(#blueCyan)" stroke-width="3"/>
      <polyline points="260,300 340,300 365,255 395,345 425,275 450,300 540,300" fill="none" stroke="#19D3FF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`);
  }

  if (kind === 'proof-dashboard') {
    return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      ${commonDefs}
      <rect x="90" y="75" width="1020" height="525" rx="22" fill="#081B3A" stroke="#16335F" stroke-width="2"/>
      <rect x="130" y="115" width="290" height="135" rx="14" fill="#040F21" stroke="#1E90FF" stroke-width="1.5"/>
      <rect x="455" y="115" width="290" height="135" rx="14" fill="#040F21" stroke="#19D3FF" stroke-width="1.5"/>
      <rect x="780" y="115" width="290" height="135" rx="14" fill="#040F21" stroke="#16335F" stroke-width="1.5"/>
      <circle cx="205" cy="182" r="38" fill="none" stroke="#16335F" stroke-width="10"/>
      <circle cx="205" cy="182" r="38" fill="none" stroke="#19D3FF" stroke-width="10" stroke-dasharray="175 240" stroke-linecap="round"/>
      <rect x="275" y="160" width="110" height="14" rx="7" fill="#1E90FF" opacity="0.8"/>
      <rect x="275" y="188" width="75" height="12" rx="6" fill="#9FB3CF" opacity="0.45"/>
      <polyline points="490,215 540,185 590,198 645,150 710,138" fill="none" stroke="#19D3FF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="820" y="148" width="210" height="16" rx="8" fill="#1E90FF" opacity="0.75"/>
      <rect x="820" y="178" width="160" height="12" rx="6" fill="#19D3FF" opacity="0.6"/>
      <rect x="820" y="204" width="185" height="12" rx="6" fill="#16335F"/>
      <rect x="130" y="285" width="580" height="270" rx="16" fill="#040F21" stroke="#16335F" stroke-width="1.5"/>
      ${[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const h = [90, 130, 115, 165, 190, 175, 210][i];
        return `<rect x="${175 + i * 72}" y="${515 - h}" width="38" height="${h}" rx="8" fill="url(#blueCyan)" opacity="${0.55 + i * 0.06}"/>`;
      }).join('')}
      <rect x="745" y="285" width="325" height="270" rx="16" fill="#040F21" stroke="#16335F" stroke-width="1.5"/>
      ${[0, 1, 2, 3].map((i) => `
        <circle cx="790" cy="${345 + i * 54}" r="12" fill="${i % 2 === 0 ? '#19D3FF' : '#1E90FF'}"/>
        <rect x="820" y="${337 + i * 54}" width="210" height="14" rx="7" fill="#16335F"/>
        <rect x="820" y="${337 + i * 54}" width="${120 + i * 20}" height="14" rx="7" fill="url(#blueCyan)" opacity="0.7"/>
      `).join('')}
    </svg>`);
  }

  // lead-magnet-cover (600x800)
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    ${commonDefs}
    <rect x="65" y="75" width="470" height="650" rx="26" fill="#081B3A" stroke="url(#blueCyan)" stroke-width="2.5"/>
    <circle cx="300" cy="285" r="125" fill="#040F21" stroke="#1E90FF" stroke-width="2" opacity="0.85"/>
    <circle cx="300" cy="285" r="82" fill="none" stroke="#19D3FF" stroke-width="3" stroke-dasharray="14 8"/>
    <polyline points="258,285 288,315 348,250" fill="none" stroke="#19D3FF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    ${[0, 1, 2].map((i) => `
      <rect x="125" y="${465 + i * 56}" width="32" height="32" rx="8" fill="#040F21" stroke="#19D3FF" stroke-width="2"/>
      <rect x="178" y="${472 + i * 56}" width="${260 - i * 35}" height="16" rx="8" fill="url(#blueCyan)" opacity="${0.85 - i * 0.15}"/>
    `).join('')}
  </svg>`);
}

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function generateOgImage(filename, kicker, title, subtitle) {
  const width = 1200;
  const height = 630;
  const logoBuf = await sharp(LOGO_PATH).resize(84, 84).png().toBuffer();

  // Simple two-line wrap for long titles
  const words = title.split(' ');
  const lines = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length > 34) {
      lines.push(current.trim());
      current = w;
    } else {
      current += ' ' + w;
    }
  }
  if (current.trim()) lines.push(current.trim());

  const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <radialGradient id="ogBg" cx="85%" cy="20%" r="75%">
        <stop offset="0%" stop-color="#0D2C5C"/>
        <stop offset="100%" stop-color="#040F21"/>
      </radialGradient>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#ogBg)"/>
    <rect x="52" y="52" width="1096" height="526" rx="24" fill="none" stroke="#16335F" stroke-width="2"/>
    <circle cx="1030" cy="170" r="145" fill="none" stroke="#1E90FF" stroke-width="2" opacity="0.25"/>
    <circle cx="1030" cy="170" r="95" fill="none" stroke="#19D3FF" stroke-width="2" opacity="0.35"/>
    <text x="196" y="138" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="700" fill="#F2F6FC">TechnSyntax</text>
    <text x="196" y="168" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="600" fill="#19D3FF">${escapeXml(kicker)}</text>
    ${lines
      .slice(0, 3)
      .map(
        (line, i) =>
          `<text x="92" y="${285 + i * 64}" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="700" fill="#F2F6FC">${escapeXml(line)}</text>`
      )
      .join('')}
    <text x="92" y="${285 + Math.min(lines.length, 3) * 64 + 28}" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#9FB3CF">${escapeXml(subtitle)}</text>
    <text x="92" y="536" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="600" fill="#19D3FF">technsyntax.site</text>
  </svg>`);

  const composed = await sharp(svg)
    .composite([{ input: logoBuf, left: 92, top: 100 }])
    .png()
    .toBuffer();

  await writeOptimizedPair(composed, path.join(PUBLIC_DIR, 'images/og', filename), width, height);
}

function buildChecklistPdf() {
  const outPath = path.join(PUBLIC_DIR, 'downloads/ai-automation-checklist.pdf');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  return new Promise((resolve) => {
    const doc = new PDFDocument({ size: 'A4', margin: 48 });
    const stream = fs.createWriteStream(outPath);
    doc.pipe(stream);

    doc.rect(0, 0, doc.page.width, 96).fill('#040F21');
    doc.fillColor('#19D3FF').fontSize(10).font('Helvetica-Bold').text('TECHNSYNTAX GUIDE  |  TECHNSYNTAX.SITE', 48, 28);
    doc.fillColor('#F2F6FC').fontSize(20).font('Helvetica-Bold').text('AI Automation Checklist for Small Businesses', 48, 46);

    doc.fillColor('#1E293B').fontSize(10.5).font('Helvetica');
    let y = 120;

    const intro =
      'Use this one-page checklist to pick your first practical AI automation. Focus on hours saved, faster lead replies, and human sign-off where risk matters.';
    doc.text(intro, 48, y, { width: 500 });
    y += 42;

    const sections = [
      {
        heading: '1. Spot the Best First Workflows (Look for 3+ Yes Answers)',
        items: [
          '[  ] Repeated daily or weekly by you or your team (lead replies, invoicing, reports)',
          '[  ] Clear trigger: form submission, incoming email, WhatsApp message, or calendar booking',
          '[  ] Lots of copy-paste between email, spreadsheets, CRM, and billing tools',
          '[  ] Slow response currently costs you leads or customer satisfaction',
        ],
      },
      {
        heading: '2. High-Payback Automations to Start With',
        items: [
          '[  ] Instant lead reply + qualification + duplicate-free CRM logging',
          '[  ] Pre-call summary brief pulled from emails and intake notes',
          '[  ] Weekly sales & operations summary emailed automatically every Monday',
          '[  ] First-draft customer support replies grounded in your approved FAQ',
          '[  ] Overdue invoice draft reminders queued for one-click human approval',
        ],
      },
      {
        heading: '3. Safety & Ownership Checklist Before Going Live',
        items: [
          '[  ] Human approval step added before money moves or sensitive client emails send',
          '[  ] AI answers restricted to your approved documents (never guessing prices)',
          '[  ] Error alerts configured so you know immediately if a tool or API fails',
          '[  ] All accounts, workflows, prompts, and data stay under your ownership',
        ],
      },
    ];

    for (const sec of sections) {
      doc.fillColor('#0F72D6').fontSize(12).font('Helvetica-Bold').text(sec.heading, 48, y);
      y += 20;
      doc.fillColor('#1E293B').fontSize(10).font('Helvetica');
      for (const item of sec.items) {
        doc.text(item, 56, y, { width: 490 });
        y += 18;
      }
      y += 12;
    }

    doc.rect(48, y + 6, 499, 72).fill('#ECF2FC');
    doc.fillColor('#040F21').fontSize(11).font('Helvetica-Bold').text('Want help prioritizing your top 3 automations?', 64, y + 20);
    doc.fillColor('#334155').fontSize(10).font('Helvetica').text(
      'Book a free 20-minute call at technsyntax.site/contact  |  Email: info@technsyntax.site  |  WhatsApp: +91 93090 11037',
      64,
      y + 39,
      { width: 468 }
    );

    doc.end();
    stream.on('finish', () => {
      const size = fs.statSync(outPath).size;
      console.log(`Saved PDF checklist: ${(size / 1024).toFixed(1)}KB`);
      resolve();
    });
  });
}

async function main() {
  const heroSrc = findArtifact('hero_network_');
  if (heroSrc) {
    await writeOptimizedPair(heroSrc, path.join(PUBLIC_DIR, 'images/hero/hero-desktop'), 1280, 720);
    await writeOptimizedPair(heroSrc, path.join(PUBLIC_DIR, 'images/hero/hero-mobile'), 720, 900);
  }

  const beforeAfterSrc = findArtifact('before_after_');
  if (beforeAfterSrc) {
    await writeOptimizedPair(beforeAfterSrc, path.join(PUBLIC_DIR, 'images/before-after'), 960, 720);
  }

  const serviceMap = [
    ['service_audit_', 'service-audit'],
    ['service_workflow_', 'service-workflow'],
    ['service_custom_apps_', 'service-custom-apps'],
    ['multi_agent_systems_', 'service-multi-agent'],
    ['ongoing_ai_care_', 'service-care'],
    ['ai_training_workshops_hero_', 'service-training'],
  ];
  for (const [prefix, outName] of serviceMap) {
    const src = findArtifact(prefix);
    if (src) {
      await writeOptimizedPair(src, path.join(PUBLIC_DIR, 'images/services', outName), 960, 720);
    }
  }

  const audienceMap = [
    ['audience_agencies_', 'audience-agencies'],
    ['audience_startups_', 'audience-startups'],
    ['audience_smb_', 'audience-smb'],
  ];
  for (const [prefix, outName] of audienceMap) {
    const src = findArtifact(prefix);
    if (src) {
      await writeOptimizedPair(src, path.join(PUBLIC_DIR, 'images/audiences', outName), 800, 600);
    }
  }

  // Process visuals (2 generated + 2 matching dark-navy geometric vector renders)
  const buildSrc = findArtifact('process_step_2_build_');
  if (buildSrc) {
    await writeOptimizedPair(buildSrc, path.join(PUBLIC_DIR, 'images/process/process-build'), 800, 600);
  }
  const launchSrc = findArtifact('process_step_3_launch_');
  if (launchSrc) {
    await writeOptimizedPair(launchSrc, path.join(PUBLIC_DIR, 'images/process/process-launch'), 800, 600);
  }
  await writeOptimizedPair(makeVectorSvg('process-audit', 800, 600), path.join(PUBLIC_DIR, 'images/process/process-audit'), 800, 600);
  await writeOptimizedPair(makeVectorSvg('process-support', 800, 600), path.join(PUBLIC_DIR, 'images/process/process-support'), 800, 600);

  // Proof dashboard mockup & Lead magnet cover (clean geometric renders)
  await writeOptimizedPair(makeVectorSvg('proof-dashboard', 1200, 675), path.join(PUBLIC_DIR, 'images/proof-dashboard'), 1200, 675);
  await writeOptimizedPair(makeVectorSvg('lead-magnet-cover', 600, 800), path.join(PUBLIC_DIR, 'images/lead-magnet-cover'), 600, 800);

  // Open Graph images (1200x630)
  await generateOgImage('home', 'AI Automations & Custom Agents', 'Save hours, handle more leads, and lower costs', 'Workflow automation, custom AI apps, and multi-agent systems.');
  await generateOgImage('services', 'Services', '6 practical AI services built around your tools', 'Audit, workflow automation, custom agents, multi-agent systems & care.');
  await generateOgImage('pricing', 'Pricing & Ownership', 'Clear scopes with full ownership of your data', 'Flexible project tiers and monthly care retainers.');
  await generateOgImage('blog-5-tasks-to-automate', 'Blog · Workflow Automation', '5 tasks every small business can automate this month', 'Practical wins that pay back without disrupting your team.');
  await generateOgImage('blog-what-is-an-ai-agent', 'Blog · AI Agents', 'What is an AI agent, in plain words', 'How agents differ from basic chatbots and stay safe with approvals.');
  await generateOgImage('blog-choose-first-automation', 'Blog · Strategy', 'How to choose your first AI automation', 'A 4-question filter for founders and busy business owners.');

  await buildChecklistPdf();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
