/**
 * Generates all required PWA icons, Apple splash screens and screenshot
 * placeholders as valid PNG files using only Node.js built-ins (zlib).
 *
 * Output:
 *   public/icons/icon-*.png          — regular icons
 *   public/icons/icon-maskable-*.png — maskable (Android adaptive)
 *   public/icons/shortcut-*.png      — manifest shortcuts
 *   public/splash/apple-splash-*.png — iOS/iPadOS launch screens
 *   public/screenshots/*.png         — store listing placeholders
 *
 * The PNGs are solid-colour placeholders with the correct dimensions.
 * Alongside each PNG an SVG source file is also written — open these in
 * any browser or design tool to produce a high-quality replacement.
 *
 * Usage:  node scripts/generate-icons.mjs
 */

import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateSync } from "node:zlib";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT        = resolve(__dirname, "..");
const ICONS_DIR   = resolve(ROOT, "public/icons");
const SPLASH_DIR  = resolve(ROOT, "public/splash");
const SS_DIR      = resolve(ROOT, "public/screenshots");

for (const d of [ICONS_DIR, SPLASH_DIR, SS_DIR]) mkdirSync(d, { recursive: true });

// ─── Colours ──────────────────────────────────────────────────────────────
const PURPLE  = [99,  102, 241]; // #6366f1 — brand
const DPURPLE = [59,  18,  119]; // #3b1277 — dark
const WARM    = [255, 249, 236]; // #fff9ec — background

// ─── Pure-JS PNG encoder ──────────────────────────────────────────────────

function u32be(n) {
  return new Uint8Array([(n>>>24)&0xff,(n>>>16)&0xff,(n>>>8)&0xff,n&0xff]);
}

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i=0;i<256;i++){let c=i;for(let j=0;j<8;j++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[i]=c;}
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c^b)&0xff]^(c>>>8);
  return (c^0xffffffff)>>>0;
}

function chunk(type, data) {
  const tb   = Buffer.from(type,"ascii");
  const db   = Buffer.from(data);
  const body = Buffer.concat([tb, db]);
  return Buffer.concat([Buffer.from(u32be(db.length)), body, Buffer.from(u32be(crc32(body)))]);
}

/**
 * Produces a valid PNG. `pixels` is a Uint8Array of w*h RGBA values.
 */
function encodePNG(w, h, pixels) {
  const raw = Buffer.alloc(h * (1 + w * 4));
  for (let y = 0; y < h; y++) {
    raw[y*(1+w*4)] = 0; // filter = None
    for (let x = 0; x < w; x++) {
      const src = (y*w+x)*4;
      const dst = y*(1+w*4)+1+x*4;
      raw[dst]   = pixels[src];
      raw[dst+1] = pixels[src+1];
      raw[dst+2] = pixels[src+2];
      raw[dst+3] = pixels[src+3];
    }
  }
  const ihdr = Buffer.concat([
    Buffer.from(u32be(w)), Buffer.from(u32be(h)),
    Buffer.from([8, 6, 0, 0, 0]), // 8-bit RGBA
  ]);
  const compressed = deflateSync(raw, { level: 6 });
  return Buffer.concat([
    Buffer.from([137,80,78,71,13,10,26,10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", compressed),
    chunk("IEND", new Uint8Array(0)),
  ]);
}

/** Fills every pixel with the given RGBA colour. */
function solidPixels(w, h, r, g, b, a = 255) {
  const px = new Uint8Array(w * h * 4);
  for (let i = 0; i < w*h; i++) {
    px[i*4]=r; px[i*4+1]=g; px[i*4+2]=b; px[i*4+3]=a;
  }
  return px;
}

/**
 * Draws a rounded rectangle filled with a gradient simulation (two-colour blend).
 * Also overlays a bold "A" text mark using a simple bitmap font approach —
 * or just writes a flat branded square if the size is very small.
 */
function iconPixels(size, maskable = false) {
  const px = solidPixels(size, size, WARM[0], WARM[1], WARM[2]);
  const pad  = maskable ? Math.round(size * 0.15) : 0;
  const r1 = Math.round(size * 0.22); // corner radius approximation

  // Fill rounded rect with purple gradient (top-left lighter, bottom-right darker)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Rounded rect check (approximation)
      const inX = x >= pad && x < size - pad;
      const inY = y >= pad && y < size - pad;
      if (!inX || !inY) continue;

      const lx = x - pad, ly = y - pad;
      const sw = size - 2*pad, sh = size - 2*pad;

      // Exclude corners beyond radius
      const cx = lx < r1 ? r1 : (lx > sw-r1 ? sw-r1 : lx);
      const cy = ly < r1 ? r1 : (ly > sh-r1 ? sh-r1 : ly);
      const dist = Math.sqrt((lx-cx)**2 + (ly-cy)**2);
      if (dist > r1) continue;

      // Gradient: blend from #8b45f7 (top-left) to #6366f1 (bottom-right)
      const t  = (x + y) / (size * 2);
      const ri = Math.round(139 + t*(99-139));  // 8b → 63
      const gi = Math.round(69  + t*(102-69));  // 45 → 66
      const bi = Math.round(247 + t*(241-247)); // f7 → f1
      const idx = (y*size+x)*4;
      px[idx]=ri; px[idx+1]=gi; px[idx+2]=bi; px[idx+3]=255;
    }
  }

  // Draw a simple "A" using a bitmapped stroke in the centre (white)
  // We do this with a thick stroked triangle approximation
  const cx = size/2, cy = size/2;
  const letterH = size * 0.40;
  const letterW = size * 0.32;
  const thick   = Math.max(2, Math.round(size * 0.07));

  function setWhite(px2, py2) {
    for (let dy=-thick; dy<=thick; dy++) for (let dx=-thick; dx<=thick; dx++) {
      const nx=Math.round(px2+dx), ny=Math.round(py2+dy);
      if (nx<0||ny<0||nx>=size||ny>=size) continue;
      const i=(ny*size+nx)*4;
      px[i]=255; px[i+1]=255; px[i+2]=255; px[i+3]=255;
    }
  }

  // Left stroke of A
  const topX = cx, topY = cy - letterH/2;
  const blX  = cx - letterW/2, blY = cy + letterH/2;
  const brX  = cx + letterW/2, brY = cy + letterH/2;
  const steps = Math.round(letterH * 2);
  for (let s=0; s<=steps; s++) {
    const t2=s/steps;
    setWhite(topX*(1-t2)+blX*t2, topY*(1-t2)+blY*t2);
    setWhite(topX*(1-t2)+brX*t2, topY*(1-t2)+brY*t2);
  }
  // Crossbar
  const crossY = cy + letterH*0.08;
  const crossL = cx - letterW*0.28;
  const crossR = cx + letterW*0.28;
  const csteps = Math.round(letterW * 1.5);
  for (let s=0; s<=csteps; s++) {
    const t2=s/csteps;
    setWhite(crossL + t2*(crossR-crossL), crossY);
  }

  return px;
}

function splashPixels(w, h) {
  const px = solidPixels(w, h, WARM[0], WARM[1], WARM[2]);

  // Draw decorative blobs
  const blobs = [
    { cx: w*0.1, cy: h*0.12, r: Math.min(w,h)*0.08, col: [255,107,107,26] },
    { cx: w*0.9, cy: h*0.08, r: Math.min(w,h)*0.10, col: [62,198,255,30]  },
    { cx: w*0.85,cy: h*0.9,  r: Math.min(w,h)*0.11, col: [255,210,63,36]  },
    { cx: w*0.08,cy: h*0.88, r: Math.min(w,h)*0.09, col: [46,196,182,30]  },
  ];
  for (const bl of blobs) {
    for (let y=Math.max(0,Math.floor(bl.cy-bl.r)); y<Math.min(h,Math.ceil(bl.cy+bl.r)); y++) {
      for (let x=Math.max(0,Math.floor(bl.cx-bl.r)); x<Math.min(w,Math.ceil(bl.cx+bl.r)); x++) {
        if ((x-bl.cx)**2+(y-bl.cy)**2 <= bl.r**2) {
          const i=(y*w+x)*4;
          // Alpha blend over warm background
          const a=bl.col[3]/255;
          px[i]  = Math.round(px[i]  *(1-a)+bl.col[0]*a);
          px[i+1]= Math.round(px[i+1]*(1-a)+bl.col[1]*a);
          px[i+2]= Math.round(px[i+2]*(1-a)+bl.col[2]*a);
        }
      }
    }
  }

  // Draw the icon square in the centre
  const iconSize = Math.round(Math.min(w, h) * 0.20);
  const ix = Math.round(w/2 - iconSize/2);
  const iy = Math.round(h/2 - iconSize/2);
  const iconPx = iconPixels(iconSize, false);
  for (let y=0; y<iconSize; y++) for (let x=0; x<iconSize; x++) {
    const si = (y*iconSize+x)*4;
    const di = ((iy+y)*w+(ix+x))*4;
    if (iy+y>=0&&iy+y<h&&ix+x>=0&&ix+x<w) {
      const a=iconPx[si+3]/255;
      px[di]  =Math.round(px[di]  *(1-a)+iconPx[si]  *a);
      px[di+1]=Math.round(px[di+1]*(1-a)+iconPx[si+1]*a);
      px[di+2]=Math.round(px[di+2]*(1-a)+iconPx[si+2]*a);
      px[di+3]=255;
    }
  }

  return px;
}

function screenshotPixels(w, h) {
  // Warm background with a simple border rect
  const px = solidPixels(w, h, WARM[0], WARM[1], WARM[2]);
  const bx=Math.round(w*0.05), by=Math.round(h*0.05);
  const bw=Math.round(w*0.9),  bh=Math.round(h*0.9);
  // Draw border (3px)
  for (let t=0; t<3; t++) {
    for (let x=bx+t; x<bx+bw-t; x++) {
      for (const y of [by+t, by+bh-1-t]) {
        const i=(y*w+x)*4; px[i]=PURPLE[0]; px[i+1]=PURPLE[1]; px[i+2]=PURPLE[2]; px[i+3]=180;
      }
    }
    for (let y=by+t; y<by+bh-t; y++) {
      for (const x of [bx+t, bx+bw-1-t]) {
        const i=(y*w+x)*4; px[i]=PURPLE[0]; px[i+1]=PURPLE[1]; px[i+2]=PURPLE[2]; px[i+3]=180;
      }
    }
  }
  return px;
}

// ─── SVG sources (for manual high-quality replacement) ───────────────────

function iconSVG(size, maskable = false) {
  const pad = maskable ? size*0.15 : size*0.10;
  const r   = size*0.22;
  const cx  = size/2, cy = size/2;
  const ts  = Math.round((size - 2*pad) * 0.50);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
  <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#8b45f7"/><stop offset="100%" stop-color="#6366f1"/>
  </linearGradient></defs>
  <rect width="${size}" height="${size}" rx="${r}" fill="url(#g)"/>
  <text x="${cx}" y="${cy+ts*0.36}" font-family="Arial" font-size="${ts}" font-weight="900"
    text-anchor="middle" fill="#fff">A</text>
  <text x="${cx+size*0.28}" y="${cy-size*0.18}" font-family="Arial" font-size="${Math.round(ts*0.3)}"
    text-anchor="middle" fill="#ffd23f">✦</text>
</svg>`;
}

function splashSVG(w, h) {
  const is = Math.round(Math.min(w,h)*0.20);
  const cx = w/2, cy = h/2;
  const ls = Math.round(Math.min(w,h)*0.042);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#f6f0ff"/><stop offset="100%" stop-color="#fff9ec"/>
  </linearGradient><linearGradient id="ic" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#8b45f7"/><stop offset="100%" stop-color="#6366f1"/>
  </linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <circle cx="${w*0.1}" cy="${h*0.12}" r="${Math.min(w,h)*0.08}" fill="rgba(255,107,107,.10)"/>
  <circle cx="${w*0.9}" cy="${h*0.08}" r="${Math.min(w,h)*0.10}" fill="rgba(62,198,255,.12)"/>
  <circle cx="${w*0.85}" cy="${h*0.9}" r="${Math.min(w,h)*0.11}" fill="rgba(255,210,63,.14)"/>
  <circle cx="${w*0.08}" cy="${h*0.88}" r="${Math.min(w,h)*0.09}" fill="rgba(46,196,182,.12)"/>
  <rect x="${cx-is/2}" y="${cy-is/2}" width="${is}" height="${is}" rx="${is*0.22}" fill="url(#ic)"/>
  <text x="${cx}" y="${cy+is*0.18}" font-family="Arial" font-size="${Math.round(is*0.50)}" font-weight="900"
    text-anchor="middle" fill="#fff">A</text>
  <text x="${cx}" y="${cy+is*0.72}" font-family="Arial" font-size="${ls}" font-weight="800"
    text-anchor="middle" fill="#3b1277">AdaptiveMinds</text>
  <text x="${cx}" y="${cy+is*0.72+ls*1.5}" font-family="Arial" font-size="${Math.round(ls*0.65)}"
    text-anchor="middle" fill="#7524e8">Learn · Play · Create</text>
</svg>`;
}

// ─── Helpers ──────────────────────────────────────────────────────────────

function write(filePath, pngBuf, svgSrc) {
  writeFileSync(filePath, pngBuf);
  writeFileSync(filePath.replace(/\.png$/, ".svg"), svgSrc);
}

function skip(label) { console.log(`  skip  ${label} (already exists)`); }
function done(label) { console.log(`  ✓     ${label}`); }

// ─── Main ─────────────────────────────────────────────────────────────────

const ICON_SIZES     = [72, 96, 128, 144, 152, 192, 256, 384, 512];
const MASKABLE_SIZES = [192, 512];

const SPLASH_SIZES = [
  { w:2048, h:2732, name:"apple-splash-2048-2732" },
  { w:1668, h:2388, name:"apple-splash-1668-2388" },
  { w:1536, h:2048, name:"apple-splash-1536-2048" },
  { w:1125, h:2436, name:"apple-splash-1125-2436" },
  { w:1242, h:2208, name:"apple-splash-1242-2208" },
  { w:750,  h:1334, name:"apple-splash-750-1334"  },
  { w:640,  h:1136, name:"apple-splash-640-1136"  },
];

const SHORTCUT_COLOURS = {
  "shortcut-learn":   [99,102,241],
  "shortcut-stories": [139,69,247],
  "shortcut-art":     [255,122,198],
};

console.log("\n🎨  Generating AdaptiveMinds PWA assets…\n");

// Regular icons
console.log("── Icons ──");
for (const size of ICON_SIZES) {
  const path = resolve(ICONS_DIR, `icon-${size}.png`);
  if (existsSync(path)) { skip(`icon-${size}.png`); continue; }
  const px  = iconPixels(size, false);
  const png = encodePNG(size, size, px);
  write(path, png, iconSVG(size, false));
  done(`icon-${size}.png`);
}

// Maskable icons
console.log("\n── Maskable icons ──");
for (const size of MASKABLE_SIZES) {
  const path = resolve(ICONS_DIR, `icon-maskable-${size}.png`);
  if (existsSync(path)) { skip(`icon-maskable-${size}.png`); continue; }
  const px  = iconPixels(size, true);
  const png = encodePNG(size, size, px);
  write(path, png, iconSVG(size, true));
  done(`icon-maskable-${size}.png`);
}

// Shortcut icons
console.log("\n── Shortcut icons ──");
for (const [name, col] of Object.entries(SHORTCUT_COLOURS)) {
  const path = resolve(ICONS_DIR, `${name}.png`);
  if (existsSync(path)) { skip(`${name}.png`); continue; }
  const px  = solidPixels(96, 96, col[0], col[1], col[2]);
  const png = encodePNG(96, 96, px);
  write(path, png, `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" rx="21" fill="rgb(${col.join(",")})"/></svg>`);
  done(`${name}.png`);
}

// Splash screens
console.log("\n── Apple splash screens ──");
for (const { w, h, name } of SPLASH_SIZES) {
  const path = resolve(SPLASH_DIR, `${name}.png`);
  if (existsSync(path)) { skip(`${name}.png`); continue; }
  const px  = splashPixels(w, h);
  const png = encodePNG(w, h, px);
  write(path, png, splashSVG(w, h));
  done(`${name}.png  (${w}×${h})`);
}

// Screenshot placeholders
console.log("\n── Screenshot placeholders ──");
for (const { w, h, name } of [
  { w:390,  h:844,  name:"screenshot-mobile"  },
  { w:1024, h:768,  name:"screenshot-tablet"  },
]) {
  const path = resolve(SS_DIR, `${name}.png`);
  if (existsSync(path)) { skip(`${name}.png`); continue; }
  const px  = screenshotPixels(w, h);
  const png = encodePNG(w, h, px);
  writeFileSync(path, png);
  done(`${name}.png  (${w}×${h})`);
}

console.log(`
✅  Done!

All PNG files have been written alongside .svg source files.
Open the .svg files in a browser or design tool to produce
high-quality replacements before App Store submission.
`);
