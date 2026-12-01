// Shrinks the big photos in public/assets/img and public/gallery IN PLACE.
// Same file names and formats, so no page needs to change. Typically cuts 70-90% of the weight.
//
//   node scripts/optimize-images.mjs --dry     list what would change, touch nothing
//   node scripts/optimize-images.mjs           optimize
//   options: --max=1920 (max width)  --quality=76  --min-kb=150  --png-lossy
//
// Safe to run again: files that are already small are skipped. Git keeps your originals.
import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const args = process.argv.slice(2);
const opt = (name, def) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? Number(a.split("=")[1]) : def;
};
const DRY = args.includes("--dry");
const PNG_LOSSY = args.includes("--png-lossy");
const MAXW = opt("max", 1920);
const QUALITY = opt("quality", 76);
const MIN_KB = opt("min-kb", 150);
const DIRS = ["public/assets/img", "public/gallery"];
const EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error("sharp is not installed. Run `npm install` first (it is already in package.json).");
  process.exit(1);
}

function* walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (EXTS.has(path.extname(e.name).toLowerCase())) yield p;
  }
}

const mb = (n) => (n / 1048576).toFixed(2) + " MB";
let before = 0, after = 0, changed = 0, skipped = 0;
const rows = [];

for (const dir of DIRS) {
  for (const file of walk(path.join(ROOT, dir))) {
    const rel = path.relative(ROOT, file).replace(/\\/g, "/");
    const size = fs.statSync(file).size;
    const ext = path.extname(file).toLowerCase();
    try {
      const meta = await sharp(file, { animated: ext === ".webp" }).metadata();
      if (size < MIN_KB * 1024 && (meta.width || 0) <= MAXW) { skipped++; continue; }
      let img = sharp(file, { animated: ext === ".webp" }).rotate().resize({ width: MAXW, withoutEnlargement: true });
      if (ext === ".png") {
        img = PNG_LOSSY
          ? img.png({ compressionLevel: 9, palette: true, quality: 85, effort: 10 })
          : img.png({ compressionLevel: 9, adaptiveFiltering: true, effort: 10 });
      } else if (ext === ".webp") {
        img = img.webp({ quality: QUALITY, effort: 5 });
      } else {
        img = img.jpeg({ quality: QUALITY, mozjpeg: true, progressive: true });
      }
      const out = await img.toBuffer();
      if (out.length >= size * 0.9) { skipped++; continue; } // not worth it
      before += size; after += out.length; changed++;
      rows.push(`${mb(size).padStart(9)} -> ${mb(out.length).padStart(9)}  ${rel}`);
      if (!DRY) {
        const tmp = file + ".tmp";
        fs.writeFileSync(tmp, out);
        fs.renameSync(tmp, file);
      }
    } catch (e) {
      console.warn(`  skipped ${rel}: ${e.message}`);
    }
  }
}

console.log(rows.join("\n"));
console.log(
  `\n${DRY ? "[dry run] would optimize" : "Optimized"} ${changed} file(s), left ${skipped} alone.\n` +
    `Total: ${mb(before)} -> ${mb(after)}  (saved ${mb(before - after)}, ${before ? Math.round((1 - after / before) * 100) : 0}%)`
);
