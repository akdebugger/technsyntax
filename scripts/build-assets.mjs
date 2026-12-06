import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import PDFDocument from 'pdfkit';

const PUBLIC_DIR = 'C:/Users/KHANA/.gemini/antigravity/scratch/technsyntax/public';
const LOGO_PATH = path.join(PUBLIC_DIR, 'brand/technsyntax-logo.png');
const MAX_BYTES = 148 * 1024; // Strictly under 150 KB

async function writeOptimizedPair(svgBuffer, outBaseNoExt, width, height) {
  fs.mkdirSync(path.dirname(outBaseNoExt), { recursive: true });

  let webpQuality = 88;
  let webpBuf;
  while (webpQuality >= 40) {
    webpBuf = await sharp(svgBuffer, { density: 144 })
      .resize(width, height, { fit: 'cover', position: 'centre' })
      .webp({ quality: webpQuality, effort: 5 })
      .toBuffer();
    if (webpBuf.length <= MAX_BYTES) break;
    webpQuality -= 8;
  }
  fs.writeFileSync(`${outBaseNoExt}.webp`, webpBuf);

  let jpgQuality = 88;
  let jpgBuf;
  while (jpgQuality >= 40) {
    jpgBuf = await sharp(svgBuffer, { density: 144 })
      .resize(width, height, { fit: 'cover', position: 'centre' })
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

function baseCanvas(width, height, accentMode = 'blue') {
  const glow2 =
    accentMode === 'emerald'
      ? '#10B981'
      : accentMode === 'indigo'
        ? '#6366F1'
        : accentMode === 'amber'
          ? '#F59E0B'
          : '#06B6D4';

  const defs = `
    <defs>
      <linearGradient id="bgWhiteBlue" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="55%" stop-color="#F4F8FF"/>
        <stop offset="100%" stop-color="#E8F1FF"/>
      </linearGradient>
      <radialGradient id="haloTop" cx="22%" cy="18%" r="55%">
        <stop offset="0%" stop-color="#1D6FF2" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="#1D6FF2" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="haloBottom" cx="82%" cy="82%" r="55%">
        <stop offset="0%" stop-color="${glow2}" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="${glow2}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="gradBlue" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#1D6FF2"/>
        <stop offset="100%" stop-color="#06B6D4"/>
      </linearGradient>
      <linearGradient id="gradIndigo" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#4F46E5"/>
        <stop offset="100%" stop-color="#8B5CF6"/>
      </linearGradient>
      <linearGradient id="gradEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#10B981"/>
        <stop offset="100%" stop-color="#06B6D4"/>
      </linearGradient>
      <linearGradient id="gradAmber" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F59E0B"/>
        <stop offset="100%" stop-color="#F97316"/>
      </linearGradient>
      <linearGradient id="gradRose" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F43F5E"/>
        <stop offset="100%" stop-color="#FB7185"/>
      </linearGradient>
      <filter id="cardShadow" x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#0B2454" flood-opacity="0.09"/>
      </filter>
      <filter id="softGlow" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#1D6FF2" flood-opacity="0.22"/>
      </filter>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#bgWhiteBlue)"/>
    <rect width="${width}" height="${height}" fill="url(#haloTop)"/>
    <rect width="${width}" height="${height}" fill="url(#haloBottom)"/>
    <g stroke="#DCE8FA" stroke-width="1" opacity="0.65">
      ${Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${Math.round((height / 10) * i)}" x2="${width}" y2="${Math.round((height / 10) * i)}"/>`).join('')}
      ${Array.from({ length: 12 }, (_, i) => `<line x1="${Math.round((width / 12) * i)}" y1="0" x2="${Math.round((width / 12) * i)}" y2="${height}"/>`).join('')}
    </g>
  `;
  return defs;
}

function makeHeroSvg(width, height, isMobile = false) {
  const cx = Math.round(width / 2);
  const cy = Math.round(height / 2);
  const spreadX = isMobile ? 185 : 360;
  const spreadY = isMobile ? 210 : 155;

  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    ${baseCanvas(width, height, 'indigo')}
    <!-- Flowing colorful stream lines -->
    <path d="M ${cx - spreadX} ${cy - spreadY} C ${cx - 120} ${cy - spreadY}, ${cx - 120} ${cy}, ${cx} ${cy}" fill="none" stroke="url(#gradBlue)" stroke-width="5" stroke-linecap="round"/>
    <path d="M ${cx - spreadX} ${cy + spreadY} C ${cx - 120} ${cy + spreadY}, ${cx - 120} ${cy}, ${cx} ${cy}" fill="none" stroke="url(#gradIndigo)" stroke-width="5" stroke-linecap="round"/>
    <path d="M ${cx} ${cy} C ${cx + 120} ${cy}, ${cx + 120} ${cy - spreadY}, ${cx + spreadX} ${cy - spreadY}" fill="none" stroke="url(#gradEmerald)" stroke-width="5" stroke-linecap="round"/>
    <path d="M ${cx} ${cy} C ${cx + 120} ${cy}, ${cx + 120} ${cy + spreadY}, ${cx + spreadX} ${cy + spreadY}" fill="none" stroke="url(#gradAmber)" stroke-width="5" stroke-linecap="round"/>

    <!-- Node 1: Top-left Inbox / Trigger -->
    <g filter="url(#cardShadow)">
      <rect x="${cx - spreadX - 95}" y="${cy - spreadY - 62}" width="190" height="124" rx="22" fill="#FFFFFF" stroke="#DBEAFE" stroke-width="2"/>
      <rect x="${cx - spreadX - 72}" y="${cy - spreadY - 38}" width="46" height="46" rx="14" fill="url(#gradBlue)"/>
      <path d="M ${cx - spreadX - 60} ${cy - spreadY - 22} L ${cx - spreadX - 49} ${cy - spreadY - 11} L ${cx - spreadX - 38} ${cy - spreadY - 22}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="${cx - spreadX - 14}" y="${cy - spreadY - 32}" width="86" height="12" rx="6" fill="#0B1A33" opacity="0.82"/>
      <rect x="${cx - spreadX - 14}" y="${cy - spreadY - 12}" width="62" height="10" rx="5" fill="#94A3B8" opacity="0.5"/>
      <rect x="${cx - spreadX - 72}" y="${cy - spreadY + 24}" width="144" height="16" rx="8" fill="#EFF6FF"/>
      <rect x="${cx - spreadX - 72}" y="${cy - spreadY + 24}" width="96" height="16" rx="8" fill="url(#gradBlue)" opacity="0.85"/>
    </g>

    <!-- Node 2: Bottom-left Tools & Data -->
    <g filter="url(#cardShadow)">
      <rect x="${cx - spreadX - 95}" y="${cy + spreadY - 62}" width="190" height="124" rx="22" fill="#FFFFFF" stroke="#E0E7FF" stroke-width="2"/>
      <rect x="${cx - spreadX - 72}" y="${cy + spreadY - 38}" width="46" height="46" rx="14" fill="url(#gradIndigo)"/>
      <circle cx="${cx - spreadX - 49}" cy="${cy + spreadY - 15}" r="11" fill="none" stroke="#FFFFFF" stroke-width="3"/>
      <rect x="${cx - spreadX - 14}" y="${cy + spreadY - 32}" width="84" height="12" rx="6" fill="#0B1A33" opacity="0.82"/>
      <rect x="${cx - spreadX - 14}" y="${cy + spreadY - 12}" width="58" height="10" rx="5" fill="#94A3B8" opacity="0.5"/>
      <rect x="${cx - spreadX - 72}" y="${cy + spreadY + 24}" width="42" height="16" rx="8" fill="#EEF2FF"/>
      <rect x="${cx - spreadX - 22}" y="${cy + spreadY + 24}" width="42" height="16" rx="8" fill="#E0F2FE"/>
      <rect x="${cx - spreadX + 28}" y="${cy + spreadY + 24}" width="42" height="16" rx="8" fill="#D1FAE5"/>
    </g>

    <!-- Center AI Core -->
    <g filter="url(#softGlow)">
      <circle cx="${cx}" cy="${cy}" r="96" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="3"/>
      <circle cx="${cx}" cy="${cy}" r="76" fill="url(#gradBlue)" opacity="0.12"/>
      <circle cx="${cx}" cy="${cy}" r="54" fill="url(#gradBlue)"/>
      <circle cx="${cx}" cy="${cy}" r="24" fill="none" stroke="#FFFFFF" stroke-width="4"/>
      <circle cx="${cx}" cy="${cy}" r="8" fill="#FFFFFF"/>
    </g>

    <!-- Node 3: Top-right Outcome / Approved -->
    <g filter="url(#cardShadow)">
      <rect x="${cx + spreadX - 95}" y="${cy - spreadY - 62}" width="190" height="124" rx="22" fill="#FFFFFF" stroke="#D1FAE5" stroke-width="2"/>
      <rect x="${cx + spreadX - 72}" y="${cy - spreadY - 38}" width="46" height="46" rx="14" fill="url(#gradEmerald)"/>
      <polyline points="${cx + spreadX - 59},${cy - spreadY - 15} ${cx + spreadX - 51},${cy - spreadY - 7} ${cx + spreadX - 38},${cy - spreadY - 22}" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="${cx + spreadX - 14}" y="${cy - spreadY - 32}" width="88" height="12" rx="6" fill="#0B1A33" opacity="0.82"/>
      <rect x="${cx + spreadX - 14}" y="${cy - spreadY - 12}" width="54" height="10" rx="5" fill="#10B981" opacity="0.7"/>
      <polyline points="${cx + spreadX - 70},${cy - spreadY + 42} ${cx + spreadX - 34},${cy - spreadY + 26} ${cx + spreadX + 4},${cy - spreadY + 34} ${cx + spreadX + 44},${cy - spreadY + 14} ${cx + spreadX + 74},${cy - spreadY + 18}" fill="none" stroke="#10B981" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Node 4: Bottom-right Growth / Metrics -->
    <g filter="url(#cardShadow)">
      <rect x="${cx + spreadX - 95}" y="${cy + spreadY - 62}" width="190" height="124" rx="22" fill="#FFFFFF" stroke="#FEF3C7" stroke-width="2"/>
      <rect x="${cx + spreadX - 72}" y="${cy + spreadY - 38}" width="46" height="46" rx="14" fill="url(#gradAmber)"/>
      <rect x="${cx + spreadX - 58}" y="${cy + spreadY - 14}" width="6" height="14" rx="3" fill="#FFFFFF"/>
      <rect x="${cx + spreadX - 48}" y="${cy + spreadY - 22}" width="6" height="22" rx="3" fill="#FFFFFF"/>
      <rect x="${cx + spreadX - 38}" y="${cy + spreadY - 18}" width="6" height="18" rx="3" fill="#FFFFFF"/>
      <rect x="${cx + spreadX - 14}" y="${cy + spreadY - 32}" width="82" height="12" rx="6" fill="#0B1A33" opacity="0.82"/>
      <rect x="${cx + spreadX - 14}" y="${cy + spreadY - 12}" width="64" height="10" rx="5" fill="#94A3B8" opacity="0.5"/>
      <rect x="${cx + spreadX - 72}" y="${cy + spreadY + 24}" width="144" height="16" rx="8" fill="#FEF3C7"/>
      <rect x="${cx + spreadX - 72}" y="${cy + spreadY + 24}" width="114" height="16" rx="8" fill="url(#gradAmber)"/>
    </g>
  </svg>`);
}

function makeBeforeAfterSvg() {
  const w = 960, h = 720;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${baseCanvas(w, h, 'emerald')}
    <!-- Left chaotic cards (Amber / Rose) -->
    <g filter="url(#cardShadow)">
      <g transform="translate(85,125) rotate(-8)">
        <rect width="235" height="135" rx="18" fill="#FFFFFF" stroke="#FECDD3" stroke-width="2"/>
        <circle cx="38" cy="40" r="18" fill="url(#gradRose)"/>
        <rect x="70" y="28" width="125" height="12" rx="6" fill="#FDA4AF"/>
        <rect x="26" y="76" width="175" height="10" rx="5" fill="#E2E8F0"/>
        <rect x="26" y="98" width="130" height="10" rx="5" fill="#E2E8F0"/>
      </g>
      <g transform="translate(125,305) rotate(6)">
        <rect width="245" height="140" rx="18" fill="#FFFFFF" stroke="#FDE68A" stroke-width="2"/>
        <circle cx="38" cy="40" r="18" fill="url(#gradAmber)"/>
        <rect x="70" y="28" width="130" height="12" rx="6" fill="#FCD34D"/>
        <rect x="26" y="76" width="185" height="10" rx="5" fill="#E2E8F0"/>
        <rect x="26" y="98" width="145" height="10" rx="5" fill="#E2E8F0"/>
      </g>
      <g transform="translate(75,475) rotate(-5)">
        <rect width="230" height="130" rx="18" fill="#FFFFFF" stroke="#FECDD3" stroke-width="2"/>
        <circle cx="38" cy="40" r="18" fill="url(#gradRose)"/>
        <rect x="70" y="28" width="115" height="12" rx="6" fill="#FDA4AF"/>
        <rect x="26" y="76" width="165" height="10" rx="5" fill="#E2E8F0"/>
      </g>
    </g>

    <!-- Center luminous transformation bridge -->
    <path d="M 380 360 H 545" stroke="url(#gradBlue)" stroke-width="8" stroke-linecap="round"/>
    <circle cx="462" cy="360" r="44" fill="url(#gradBlue)" filter="url(#softGlow)"/>
    <polyline points="452,344 472,360 452,376" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Right clean aligned automated pipeline -->
    <g filter="url(#cardShadow)">
      <rect x="570" y="120" width="305" height="480" rx="26" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2.5"/>
      <rect x="604" y="160" width="238" height="84" rx="16" fill="#F0F7FF" stroke="#BFDBFE" stroke-width="1.5"/>
      <circle cx="644" cy="202" r="22" fill="url(#gradBlue)"/>
      <rect x="682" y="188" width="130" height="12" rx="6" fill="#0B1A33" opacity="0.8"/>
      <rect x="682" y="210" width="90" height="10" rx="5" fill="#1D6FF2" opacity="0.65"/>

      <rect x="604" y="270" width="238" height="84" rx="16" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1.5"/>
      <circle cx="644" cy="312" r="22" fill="url(#gradIndigo)"/>
      <rect x="682" y="298" width="120" height="12" rx="6" fill="#0B1A33" opacity="0.8"/>
      <rect x="682" y="320" width="105" height="10" rx="5" fill="#6366F1" opacity="0.65"/>

      <rect x="604" y="380" width="238" height="84" rx="16" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1.5"/>
      <circle cx="644" cy="422" r="22" fill="url(#gradEmerald)"/>
      <polyline points="635,422 642,429 654,415" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="682" y="408" width="135" height="12" rx="6" fill="#0B1A33" opacity="0.8"/>
      <rect x="682" y="430" width="85" height="10" rx="5" fill="#10B981" opacity="0.75"/>

      <rect x="604" y="492" width="238" height="72" rx="16" fill="url(#gradBlue)"/>
      <rect x="634" y="520" width="178" height="14" rx="7" fill="#FFFFFF" opacity="0.9"/>
    </g>
  </svg>`);
}

function makeServiceSvg(kind) {
  const w = 960, h = 720;
  if (kind === 'service-audit') {
    return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      ${baseCanvas(w, h, 'blue')}
      <g filter="url(#cardShadow)">
        <rect x="130" y="100" width="700" height="520" rx="28" fill="#FFFFFF" stroke="#DBEAFE" stroke-width="2"/>
        <circle cx="330" cy="360" r="145" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="3"/>
        <circle cx="330" cy="360" r="102" fill="none" stroke="url(#gradBlue)" stroke-width="18" stroke-dasharray="480 650" stroke-linecap="round"/>
        <circle cx="330" cy="360" r="64" fill="#FFFFFF" stroke="#DBEAFE" stroke-width="2"/>
        <polyline points="306,360 324,378 358,340" fill="none" stroke="#10B981" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        ${[
          { y: 205, w: 230, g: 'url(#gradEmerald)', bg: '#ECFDF5' },
          { y: 290, w: 195, g: 'url(#gradBlue)', bg: '#EFF6FF' },
          { y: 375, w: 170, g: 'url(#gradIndigo)', bg: '#EEF2FF' },
          { y: 460, w: 140, g: 'url(#gradAmber)', bg: '#FEF3C7' },
        ].map((r) => `
          <rect x="520" y="${r.y}" width="255" height="58" rx="14" fill="${r.bg}"/>
          <rect x="542" y="${r.y + 20}" width="${r.w}" height="18" rx="9" fill="${r.g}"/>
        `).join('')}
      </g>
    </svg>`);
  }

  if (kind === 'service-workflow') {
    return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      ${baseCanvas(w, h, 'emerald')}
      <path d="M 220 230 C 370 230, 370 360, 480 360 C 590 360, 590 230, 740 230" fill="none" stroke="url(#gradBlue)" stroke-width="6"/>
      <path d="M 220 490 C 370 490, 370 360, 480 360 C 590 360, 590 490, 740 490" fill="none" stroke="url(#gradEmerald)" stroke-width="6"/>
      <g filter="url(#cardShadow)">
        ${[
          { x: 110, y: 155, g: 'url(#gradBlue)', b: '#DBEAFE' },
          { x: 110, y: 415, g: 'url(#gradIndigo)', b: '#E0E7FF' },
          { x: 630, y: 155, g: 'url(#gradEmerald)', b: '#D1FAE5' },
          { x: 630, y: 415, g: 'url(#gradAmber)', b: '#FDE68A' },
        ].map((c) => `
          <rect x="${c.x}" y="${c.y}" width="220" height="150" rx="22" fill="#FFFFFF" stroke="${c.b}" stroke-width="2.5"/>
          <rect x="${c.x + 26}" y="${c.y + 26}" width="52" height="52" rx="14" fill="${c.g}"/>
          <rect x="${c.x + 92}" y="${c.y + 34}" width="96" height="12" rx="6" fill="#0B1A33" opacity="0.8"/>
          <rect x="${c.x + 92}" y="${c.y + 56}" width="66" height="10" rx="5" fill="#94A3B8" opacity="0.5"/>
          <rect x="${c.x + 26}" y="${c.y + 100}" width="168" height="18" rx="9" fill="#F1F5F9"/>
          <rect x="${c.x + 26}" y="${c.y + 100}" width="118" height="18" rx="9" fill="${c.g}"/>
        `).join('')}
        <circle cx="480" cy="360" r="68" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="4" filter="url(#softGlow)"/>
        <circle cx="480" cy="360" r="46" fill="url(#gradBlue)"/>
        <polyline points="462,360 476,374 502,346" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>`);
  }

  if (kind === 'service-custom-apps') {
    return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      ${baseCanvas(w, h, 'indigo')}
      <g filter="url(#cardShadow)">
        <rect x="180" y="120" width="600" height="480" rx="28" fill="#FFFFFF" stroke="#DBEAFE" stroke-width="2.5"/>
        <rect x="180" y="120" width="600" height="64" rx="28" fill="#F1F6FF"/>
        <circle cx="228" cy="152" r="9" fill="#F43F5E"/>
        <circle cx="256" cy="152" r="9" fill="#F59E0B"/>
        <circle cx="284" cy="152" r="9" fill="#10B981"/>
        <rect x="220" y="215" width="320" height="175" rx="20" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2"/>
        <circle cx="285" cy="278" r="34" fill="url(#gradBlue)"/>
        <rect x="340" y="258" width="165" height="16" rx="8" fill="#0B1A33" opacity="0.82"/>
        <rect x="340" y="286" width="115" height="12" rx="6" fill="#1D6FF2" opacity="0.6"/>
        <rect x="248" y="336" width="264" height="26" rx="13" fill="#FFFFFF"/>
        <rect x="248" y="336" width="190" height="26" rx="13" fill="url(#gradEmerald)"/>
        <rect x="568" y="215" width="172" height="175" rx="20" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="2"/>
        <circle cx="654" cy="285" r="42" fill="url(#gradIndigo)"/>
        <rect x="600" y="348" width="108" height="16" rx="8" fill="#6366F1" opacity="0.7"/>
        <rect x="220" y="420" width="520" height="130" rx="20" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="2"/>
        <polyline points="260,515 340,470 420,490 520,445 620,462 700,435" fill="none" stroke="url(#gradEmerald)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>`);
  }

  if (kind === 'service-multi-agent') {
    return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      ${baseCanvas(w, h, 'indigo')}
      <path d="M 480 185 L 250 500 L 710 500 Z" fill="none" stroke="url(#gradBlue)" stroke-width="5" stroke-dasharray="14 10"/>
      <circle cx="480" cy="390" r="88" fill="#FFFFFF" stroke="#10B981" stroke-width="4" filter="url(#softGlow)"/>
      <circle cx="480" cy="390" r="62" fill="#ECFDF5"/>
      <polyline points="455,390 473,408 508,370" fill="none" stroke="#10B981" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <g filter="url(#cardShadow)">
        ${[
          { cx: 480, cy: 175, g: 'url(#gradBlue)', b: '#BFDBFE' },
          { cx: 250, cy: 500, g: 'url(#gradIndigo)', b: '#DDD6FE' },
          { cx: 710, cy: 500, g: 'url(#gradAmber)', b: '#FDE68A' },
        ].map((n) => `
          <rect x="${n.cx - 105}" y="${n.cy - 68}" width="210" height="136" rx="24" fill="#FFFFFF" stroke="${n.b}" stroke-width="2.5"/>
          <circle cx="${n.cx - 46}" cy="${n.cy}" r="32" fill="${n.g}"/>
          <rect x="${n.cx}" y="${n.cy - 18}" width="82" height="13" rx="6" fill="#0B1A33" opacity="0.82"/>
          <rect x="${n.cx}" y="${n.cy + 8}" width="58" height="11" rx="5" fill="#94A3B8" opacity="0.55"/>
        `).join('')}
      </g>
    </svg>`);
  }

  if (kind === 'service-care') {
    return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      ${baseCanvas(w, h, 'emerald')}
      <g filter="url(#cardShadow)">
        <rect x="160" y="120" width="640" height="480" rx="28" fill="#FFFFFF" stroke="#D1FAE5" stroke-width="2.5"/>
        <path d="M 480 185 L 625 245 V 370 C 625 468 555 520 480 545 C 405 520 335 468 335 370 V 245 Z" fill="#EFF6FF" stroke="url(#gradBlue)" stroke-width="5"/>
        <path d="M 480 218 L 592 264 V 366 C 592 442 536 485 480 506 C 424 485 368 442 368 366 V 264 Z" fill="url(#gradEmerald)" opacity="0.16"/>
        <polyline points="255,365 370,365 405,300 445,425 490,320 525,365 705,365" fill="none" stroke="url(#gradEmerald)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>`);
  }

  // service-training
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${baseCanvas(w, h, 'amber')}
    <g filter="url(#cardShadow)">
      <rect x="145" y="135" width="465" height="330" rx="24" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2.5"/>
      <rect x="180" y="175" width="395" height="205" rx="18" fill="url(#gradBlue)"/>
      <circle cx="378" cy="278" r="46" fill="#FFFFFF" opacity="0.95"/>
      <polygon points="366,258 402,278 366,298" fill="#1D6FF2"/>
      <rect x="180" y="405" width="240" height="18" rx="9" fill="#0B1A33" opacity="0.8"/>
      <rect x="520" y="255" width="295" height="330" rx="24" fill="#FFFFFF" stroke="#FDE68A" stroke-width="2.5"/>
      ${[
        { y: 295, g: 'url(#gradEmerald)' },
        { y: 385, g: 'url(#gradIndigo)' },
        { y: 475, g: 'url(#gradAmber)' },
      ].map((row) => `
        <circle cx="572" cy="${row.y + 28}" r="22" fill="${row.g}"/>
        <rect x="612" y="${row.y + 12}" width="165" height="12" rx="6" fill="#0B1A33" opacity="0.82"/>
        <rect x="612" y="${row.y + 34}" width="115" height="10" rx="5" fill="#94A3B8" opacity="0.5"/>
      `).join('')}
    </g>
  </svg>`);
}

function makeAudienceSvg(kind) {
  const w = 800, h = 600;
  if (kind === 'audience-agencies') {
    return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      ${baseCanvas(w, h, 'indigo')}
      <path d="M 400 185 V 265 M 400 265 H 185 V 345 M 400 265 V 345 M 400 265 H 615 V 345" fill="none" stroke="url(#gradBlue)" stroke-width="5" stroke-linecap="round"/>
      <g filter="url(#cardShadow)">
        <rect x="275" y="75" width="250" height="115" rx="22" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2.5"/>
        <circle cx="332" cy="132" r="28" fill="url(#gradBlue)"/>
        <rect x="376" y="114" width="118" height="14" rx="7" fill="#0B1A33" opacity="0.82"/>
        <rect x="376" y="140" width="84" height="11" rx="5" fill="#1D6FF2" opacity="0.65"/>
        ${[
          { x: 85, g: 'url(#gradIndigo)', b: '#DDD6FE' },
          { x: 300, g: 'url(#gradEmerald)', b: '#A7F3D0' },
          { x: 515, g: 'url(#gradAmber)', b: '#FDE68A' },
        ].map((c) => `
          <rect x="${c.x}" y="345" width="200" height="165" rx="22" fill="#FFFFFF" stroke="${c.b}" stroke-width="2.5"/>
          <rect x="${c.x + 24}" y="372" width="48" height="48" rx="14" fill="${c.g}"/>
          <rect x="${c.x + 24}" y="442" width="152" height="12" rx="6" fill="#0B1A33" opacity="0.8"/>
          <rect x="${c.x + 24}" y="468" width="108" height="12" rx="6" fill="${c.g}" opacity="0.75"/>
        `).join('')}
      </g>
    </svg>`);
  }
  if (kind === 'audience-startups') {
    return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      ${baseCanvas(w, h, 'blue')}
      <g filter="url(#cardShadow)">
        <rect x="115" y="95" width="570" height="410" rx="26" fill="#FFFFFF" stroke="#DBEAFE" stroke-width="2.5"/>
        ${[0, 1, 2, 3, 4].map((i) => {
          const barH = [95, 145, 195, 245, 300][i];
          const grads = ['url(#gradIndigo)', 'url(#gradBlue)', 'url(#gradBlue)', 'url(#gradEmerald)', 'url(#gradEmerald)'];
          return `<rect x="${175 + i * 95}" y="${435 - barH}" width="58" height="${barH}" rx="14" fill="${grads[i]}"/>`;
        }).join('')}
        <polyline points="204,315 299,265 394,215 489,165 584,115" fill="none" stroke="#F59E0B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="584" cy="115" r="14" fill="#F59E0B" stroke="#FFFFFF" stroke-width="4"/>
      </g>
    </svg>`);
  }
  // audience-smb
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${baseCanvas(w, h, 'emerald')}
    <g filter="url(#cardShadow)">
      <rect x="125" y="100" width="550" height="400" rx="26" fill="#FFFFFF" stroke="#D1FAE5" stroke-width="2.5"/>
      ${[
        { y: 145, g: 'url(#gradBlue)', b: '#EFF6FF' },
        { y: 255, g: 'url(#gradEmerald)', b: '#ECFDF5' },
        { y: 365, g: 'url(#gradAmber)', b: '#FEF3C7' },
      ].map((r) => `
        <rect x="165" y="${r.y}" width="470" height="86" rx="18" fill="${r.b}"/>
        <circle cx="215" cy="${r.y + 43}" r="24" fill="${r.g}"/>
        <rect x="260" y="${r.y + 24}" width="210" height="14" rx="7" fill="#0B1A33" opacity="0.82"/>
        <rect x="260" y="${r.y + 48}" width="145" height="12" rx="6" fill="#64748B" opacity="0.5"/>
        <rect x="520" y="${r.y + 27}" width="88" height="32" rx="16" fill="${r.g}"/>
      `).join('')}
    </g>
  </svg>`);
}

function makeProcessSvg(kind) {
  const w = 800, h = 600;
  const grads = {
    'process-audit': 'url(#gradBlue)',
    'process-build': 'url(#gradIndigo)',
    'process-launch': 'url(#gradEmerald)',
    'process-support': 'url(#gradAmber)',
  };
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${baseCanvas(w, h, 'blue')}
    <g filter="url(#cardShadow)">
      <rect x="140" y="100" width="520" height="400" rx="28" fill="#FFFFFF" stroke="#DBEAFE" stroke-width="2.5"/>
      <circle cx="400" cy="270" r="110" fill="${grads[kind]}" opacity="0.14"/>
      <circle cx="400" cy="270" r="76" fill="${grads[kind]}"/>
      <rect x="240" y="425" width="320" height="22" rx="11" fill="#EFF6FF"/>
      <rect x="240" y="425" width="230" height="22" rx="11" fill="${grads[kind]}"/>
    </g>
  </svg>`);
}

function makeProofDashboardSvg() {
  const w = 1200, h = 675;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${baseCanvas(w, h, 'emerald')}
    <g filter="url(#cardShadow)">
      <rect x="85" y="65" width="1030" height="545" rx="26" fill="#FFFFFF" stroke="#DBEAFE" stroke-width="2.5"/>
      <rect x="125" y="105" width="300" height="140" rx="18" fill="#F0F7FF" stroke="#BFDBFE" stroke-width="1.5"/>
      <rect x="450" y="105" width="300" height="140" rx="18" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1.5"/>
      <rect x="775" y="105" width="300" height="140" rx="18" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1.5"/>

      <circle cx="195" cy="175" r="40" fill="none" stroke="#DBEAFE" stroke-width="12"/>
      <circle cx="195" cy="175" r="40" fill="none" stroke="url(#gradBlue)" stroke-width="12" stroke-dasharray="190 260" stroke-linecap="round"/>
      <rect x="255" y="152" width="135" height="14" rx="7" fill="#0B1A33" opacity="0.82"/>
      <rect x="255" y="182" width="90" height="12" rx="6" fill="#1D6FF2" opacity="0.7"/>

      <polyline points="485,205 535,175 595,188 655,140 718,128" fill="none" stroke="url(#gradEmerald)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="718" cy="128" r="8" fill="#10B981"/>

      <rect x="815" y="140" width="220" height="16" rx="8" fill="#4F46E5" opacity="0.8"/>
      <rect x="815" y="172" width="165" height="13" rx="6" fill="#8B5CF6" opacity="0.65"/>
      <rect x="815" y="200" width="190" height="13" rx="6" fill="#DDD6FE"/>

      <rect x="125" y="275" width="590" height="295" rx="20" fill="#F8FAFF" stroke="#E2EAF6" stroke-width="1.5"/>
      ${[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const heights = [105, 150, 130, 185, 210, 195, 235];
        const grads = ['url(#gradBlue)', 'url(#gradBlue)', 'url(#gradIndigo)', 'url(#gradIndigo)', 'url(#gradEmerald)', 'url(#gradEmerald)', 'url(#gradAmber)'];
        return `<rect x="${170 + i * 74}" y="${535 - heights[i]}" width="42" height="${heights[i]}" rx="10" fill="${grads[i]}"/>`;
      }).join('')}

      <rect x="745" y="275" width="330" height="295" rx="20" fill="#F8FAFF" stroke="#E2EAF6" stroke-width="1.5"/>
      ${[0, 1, 2, 3].map((i) => {
        const gs = ['url(#gradBlue)', 'url(#gradEmerald)', 'url(#gradIndigo)', 'url(#gradAmber)'];
        return `
          <circle cx="792" cy="${338 + i * 58}" r="14" fill="${gs[i]}"/>
          <rect x="822" y="${329 + i * 58}" width="218" height="16" rx="8" fill="#E2EAF6"/>
          <rect x="822" y="${329 + i * 58}" width="${135 + i * 20}" height="16" rx="8" fill="${gs[i]}"/>
        `;
      }).join('')}
    </g>
  </svg>`);
}

function makeLeadMagnetCoverSvg() {
  const w = 600, h = 800;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${baseCanvas(w, h, 'blue')}
    <g filter="url(#cardShadow)">
      <rect x="65" y="75" width="470" height="650" rx="28" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2.5"/>
      <circle cx="300" cy="270" r="115" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2.5"/>
      <circle cx="300" cy="270" r="76" fill="url(#gradBlue)"/>
      <polyline points="264,270 290,296 342,240" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      ${[
        { y: 445, g: 'url(#gradBlue)', w: 265 },
        { y: 508, g: 'url(#gradEmerald)', w: 230 },
        { y: 571, g: 'url(#gradIndigo)', w: 195 },
      ].map((r) => `
        <rect x="115" y="${r.y}" width="36" height="36" rx="10" fill="${r.g}"/>
        <rect x="170" y="${r.y + 9}" width="${r.w}" height="18" rx="9" fill="#E2EAF6"/>
        <rect x="170" y="${r.y + 9}" width="${Math.round(r.w * 0.72)}" height="18" rx="9" fill="${r.g}"/>
      `).join('')}
    </g>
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
    ${baseCanvas(width, height, 'indigo')}
    <rect x="52" y="52" width="1096" height="526" rx="28" fill="#FFFFFF" fill-opacity="0.92" stroke="#DBEAFE" stroke-width="2"/>
    <circle cx="1020" cy="180" r="145" fill="url(#gradBlue)" opacity="0.1"/>
    <circle cx="1020" cy="180" r="95" fill="url(#gradIndigo)" opacity="0.12"/>
    <text x="196" y="138" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="700" fill="#0B1A33">TechnSyntax</text>
    <text x="196" y="168" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="600" fill="#1D6FF2">${escapeXml(kicker)}</text>
    ${lines
      .slice(0, 3)
      .map(
        (line, i) =>
          `<text x="92" y="${285 + i * 64}" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="700" fill="#0B1A33">${escapeXml(line)}</text>`
      )
      .join('')}
    <text x="92" y="${285 + Math.min(lines.length, 3) * 64 + 28}" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#4E627F">${escapeXml(subtitle)}</text>
    <text x="92" y="536" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="600" fill="#1D6FF2">technsyntax.site</text>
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

    doc.rect(0, 0, doc.page.width, 96).fill('#1D6FF2');
    doc.fillColor('#DBEAFE').fontSize(10).font('Helvetica-Bold').text('TECHNSYNTAX GUIDE  |  TECHNSYNTAX.SITE', 48, 28);
    doc.fillColor('#FFFFFF').fontSize(20).font('Helvetica-Bold').text('AI Automation Checklist for Small Businesses', 48, 46);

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
      doc.fillColor('#1D6FF2').fontSize(12).font('Helvetica-Bold').text(sec.heading, 48, y);
      y += 20;
      doc.fillColor('#1E293B').fontSize(10).font('Helvetica');
      for (const item of sec.items) {
        doc.text(item, 56, y, { width: 490 });
        y += 18;
      }
      y += 12;
    }

    doc.rect(48, y + 6, 499, 72).fill('#EEF4FF');
    doc.fillColor('#0B1A33').fontSize(11).font('Helvetica-Bold').text('Want help prioritizing your top 3 automations?', 64, y + 20);
    doc.fillColor('#334155').fontSize(10).font('Helvetica').text(
      'Book a free 20-minute call at technsyntax.site/contact  |  Email: info@technsyntax.site  |  WhatsApp AI: +91 93090 11037',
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
  await writeOptimizedPair(makeHeroSvg(1280, 720, false), path.join(PUBLIC_DIR, 'images/hero/hero-desktop'), 1280, 720);
  await writeOptimizedPair(makeHeroSvg(720, 900, true), path.join(PUBLIC_DIR, 'images/hero/hero-mobile'), 720, 900);
  await writeOptimizedPair(makeBeforeAfterSvg(), path.join(PUBLIC_DIR, 'images/before-after'), 960, 720);

  for (const s of ['service-audit', 'service-workflow', 'service-custom-apps', 'service-multi-agent', 'service-care', 'service-training']) {
    await writeOptimizedPair(makeServiceSvg(s), path.join(PUBLIC_DIR, 'images/services', s), 960, 720);
  }

  for (const a of ['audience-agencies', 'audience-startups', 'audience-smb']) {
    await writeOptimizedPair(makeAudienceSvg(a), path.join(PUBLIC_DIR, 'images/audiences', a), 800, 600);
  }

  for (const p of ['process-audit', 'process-build', 'process-launch', 'process-support']) {
    await writeOptimizedPair(makeProcessSvg(p), path.join(PUBLIC_DIR, 'images/process', p), 800, 600);
  }

  await writeOptimizedPair(makeProofDashboardSvg(), path.join(PUBLIC_DIR, 'images/proof-dashboard'), 1200, 675);
  await writeOptimizedPair(makeLeadMagnetCoverSvg(), path.join(PUBLIC_DIR, 'images/lead-magnet-cover'), 600, 800);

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
