/**
 * Convert a catalog PDF into numbered page images for the flipbook viewer.
 *
 * Usage: node scripts/prepare-catalog-flipbook.mjs <id>
 * Expects: public/catalogs/<id>.pdf
 * Writes:  public/catalogs/<id>/pages/001.webp …
 */
import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { createCanvas } from "@napi-rs/canvas";

const require = createRequire(import.meta.url);
const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const catalogId = process.argv[2];

if (!catalogId || !/^[a-z0-9-]+$/i.test(catalogId)) {
  console.error("Usage: node scripts/prepare-catalog-flipbook.mjs <id>");
  process.exit(1);
}

const pdfPath = path.join(root, "public", "catalogs", `${catalogId}.pdf`);
const outDir = path.join(root, "public", "catalogs", catalogId, "pages");

try {
  await fs.access(pdfPath);
} catch {
  console.error(`Missing PDF: ${pdfPath}`);
  process.exit(1);
}

await fs.mkdir(outDir, { recursive: true });

// Clear previous page images so renumbering stays clean after PDF swaps.
for (const name of await fs.readdir(outDir)) {
  if (/\.(webp|png|jpg|jpeg)$/i.test(name)) {
    await fs.unlink(path.join(outDir, name));
  }
}

let sharp;

try {
  sharp = require("sharp");
} catch {
  sharp = null;
}

const data = new Uint8Array(await fs.readFile(pdfPath));
const pdf = await pdfjsLib.getDocument({
  data,
  useSystemFonts: true,
  disableFontFace: true,
}).promise;

console.log(`Rendering ${pdf.numPages} pages from ${path.relative(root, pdfPath)}`);

const maxWidth = 1400;

for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
  const page = await pdf.getPage(pageNum);
  const base = page.getViewport({ scale: 1 });
  const scale = Math.min(2, maxWidth / base.width);
  const viewport = page.getViewport({ scale });
  const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
  const context = canvas.getContext("2d");

  await page.render({ canvasContext: context, viewport }).promise;

  const filename = `${String(pageNum).padStart(3, "0")}.webp`;
  const outPath = path.join(outDir, filename);
  const png = canvas.toBuffer("image/png");

  if (sharp) {
    await sharp(png).webp({ quality: 82 }).toFile(outPath);
  } else {
    await fs.writeFile(outPath.replace(/\.webp$/, ".png"), png);
  }

  process.stdout.write(`\r  page ${pageNum}/${pdf.numPages}`);
}

console.log(`\nDone → ${path.relative(root, outDir)}`);
