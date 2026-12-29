/**
 * Optimasi gambar sekali jalan untuk static export.
 *
 * Kenapa perlu: dengan `output: "export"` + `images.unoptimized`, Next.js
 * TIDAK mengoptimasi gambar saat build — file di `public/` dikirim apa adanya
 * ke browser. Jadi kompresi harus dilakukan di sini.
 *
 * Jalankan: node scripts/optimize-images.mjs
 */
import { readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const DIR = "public/images";
const MAX_WIDTH = 1600;
const QUALITY = 78;

/** Batas ukuran yang dianggap wajar untuk gambar web. */
const TARGET_KB = 250;

/** Kumpulkan JPEG di root dan subfolder (mis. tanki/), urut agar stabil. */
async function collectJpegs(dir, prefix = "") {
  const entries = await readdir(dir, { withFileTypes: true });
  const found = [];
  for (const entry of entries) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      found.push(...(await collectJpegs(path.join(dir, entry.name), rel)));
    } else if (/\.jpe?g$/i.test(entry.name)) {
      found.push(rel);
    }
  }
  return found.sort();
}

const files = await collectJpegs(DIR);

for (const file of files) {
  const full = path.join(DIR, file);
  const before = (await stat(full)).size;
  const meta = await sharp(full).metadata();
  const base = path.basename(file);

  const isOg = base.startsWith("og.");

  let pipeline = sharp(full).rotate();
  if (meta.width && meta.width > MAX_WIDTH) {
    pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  }

  // og.jpg dipakai untuk preview link sosial: wajib JPEG asli 1200x675.
  if (isOg) {
    pipeline = pipeline.resize(1200, 675, { fit: "cover", position: "center" });
  }

  const out = await pipeline
    .jpeg({ quality: isOg ? 82 : QUALITY, mozjpeg: true, progressive: true })
    .toBuffer();

  const after = out.length;
  const improved = after < before;

  if (improved) await writeFile(full, out);

  const pct = Math.round((1 - after / before) * 100);
  const flag = after > TARGET_KB * 1024 ? "  <-- masih besar" : "";
  console.log(
    `${file.padEnd(26)} ${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB` +
      ` (${improved ? `-${pct}%` : "tidak diubah"})${flag}`,
  );
}
