import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { pdf } from "pdf-to-img";

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, "source");
const DEFAULT_PDF = path.join(SOURCE_DIR, "love-anniversary.pdf");
const OUTPUT_DIR = path.join(ROOT, "public", "collection", "love-anniversary");
const THUMB_DIR = path.join(OUTPUT_DIR, "thumbs");
const DATA_FILE = path.join(ROOT, "src", "data", "loveAnniversaryPages.ts");

async function resolveSourcePdf() {
  try {
    await fs.access(DEFAULT_PDF);
    return DEFAULT_PDF;
  } catch {
    const entries = await fs.readdir(SOURCE_DIR).catch(() => []);
    const firstPdf = entries.find((name) => name.toLowerCase().endsWith(".pdf"));
    if (firstPdf) {
      return path.join(SOURCE_DIR, firstPdf);
    }
    return null;
  }
}

async function main() {
  const sourcePdf = await resolveSourcePdf();
  if (!sourcePdf) {
    console.error(
      `Missing source PDF in: ${SOURCE_DIR}\nPlease place your PDF at /source/love-anniversary.pdf and run "npm run prepare-pages" again.`
    );
    process.exit(1);
  }

  console.log(`Using PDF: ${path.basename(sourcePdf)}`);

  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  await fs.mkdir(THUMB_DIR, { recursive: true });

  console.log("Reading PDF and converting pages to WebP...");
  const document = await pdf(sourcePdf, { scale: 2.5 });
  const pages = [];
  let pageNumber = 0;

  for await (const imageBuffer of document) {
    pageNumber += 1;
    const padded = String(pageNumber).padStart(2, "0");
    const fileName = `page-${padded}.webp`;

    const previewOut = path.join(OUTPUT_DIR, fileName);
    const thumbOut = path.join(THUMB_DIR, fileName);

    await sharp(imageBuffer)
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(previewOut);

    await sharp(imageBuffer)
      .resize({ width: 400, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(thumbOut);

    pages.push({
      id: `LA-${padded}`,
      pageNumber,
      thumbSrc: `/collection/love-anniversary/thumbs/${fileName}`,
      previewSrc: `/collection/love-anniversary/${fileName}`,
      label: `Page ${pageNumber}`,
      type: "inner",
      tags: [],
    });

    console.log(`Generated ${fileName} (preview + thumb)`);
  }

  if (pages.length >= 2) {
    pages[0].type = "cover-front";
    pages[0].label = "Front Cover";
    pages[pages.length - 1].type = "cover-back";
    pages[pages.length - 1].label = "Back Cover";
  }

  const tsContent = `export type CollectionPageType = "cover-front" | "cover-back" | "inner";

export interface CollectionPage {
  id: string;
  pageNumber: number;
  thumbSrc: string;
  previewSrc: string;
  label: string;
  type: CollectionPageType;
  tags: string[];
}

export const loveAnniversaryMeta = {
  hasGeneratedImages: true,
  totalPages: ${pages.length},
};

export const loveAnniversaryPages: CollectionPage[] = ${JSON.stringify(pages, null, 2)};
`;

  await fs.writeFile(DATA_FILE, tsContent, "utf8");
  console.log(
    `Done! Generated ${pages.length} pages and updated src/data/loveAnniversaryPages.ts.`
  );
}

main().catch((err) => {
  console.error("Failed to prepare pages:", err);
  process.exit(1);
});
