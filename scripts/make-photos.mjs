/*
 * Makes small, web-ready copies of every photo the site uses.
 * Runs by itself before each build ("prebuild"); photos that have not changed
 * are skipped. The originals in public/images are never touched.
 *
 * Copies go to public/images/r/<name>.<hash>.<width>.webp and are listed in
 * lib/photo-sizes.json. The hash comes from the photo itself, so replacing a
 * photo gives it a new address and visitors never see an old copy.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WIDTHS = [480, 800, 1200, 1600, 2000];
const RECIPE = "v1-q74"; // change this when WIDTHS or the quality change
const root = join(import.meta.dirname, "..");
const out = join(root, "public/images/r");
const manifestPath = join(root, "lib/photo-sizes.json");

const sources = new Set();
const scan = (dir) => {
  for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory()) scan(path);
    else if (/\.tsx?$/.test(entry.name)) {
      for (const [src] of readFileSync(join(root, path), "utf8").matchAll(/\/images\/[\w./-]+\.(?:webp|jpe?g|png)/g)) sources.add(src);
    }
  }
};
["lib", "components", "app"].forEach(scan);

mkdirSync(out, { recursive: true });
const manifest = {};
let made = 0;
let sharp;

await Promise.all([...sources].sort().map(async (src) => {
  const file = join(root, "public", src);
  if (!existsSync(file)) return console.warn(`Photo not found: ${src}`);
  const data = readFileSync(file);
  const hash = createHash("sha256").update(RECIPE).update(data).digest("hex").slice(0, 8);
  const name = `${src.slice(8).replace(/\.\w+$/, "").replaceAll("/", "-")}.${hash}`;
  sharp ??= import("sharp").then((m) => m.default);
  const make = await sharp;
  const { width, orientation = 1, height } = await make(data).metadata();
  const full = orientation > 4 ? height : width;
  const widths = [...WIDTHS.filter((w) => w < full * 0.92), Math.min(full, WIDTHS.at(-1))].filter((w, i, all) => all.indexOf(w) === i);
  for (const w of widths) {
    const target = join(out, `${name}.${w}.webp`);
    if (existsSync(target)) continue;
    await make(data).rotate().resize({ width: w }).webp({ quality: 74, effort: 5 }).toFile(target);
    made += 1;
  }
  manifest[src] = [name, ...widths];
}));

const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
writeFileSync(manifestPath, `${JSON.stringify(sorted, null, 1).replace(/\n {2}/g, " ").replace(/\n \]/g, " ]")}\n`);
console.log(`Photos: ${Object.keys(sorted).length} ready, ${made} new copies made.`);
