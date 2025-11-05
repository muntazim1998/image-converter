// index.js
import sharp from "sharp";
import fs from "fs-extra";
import path from "path";
import readlineSync from "readline-sync";

// --- Ask user for input ---
const inputDir = readlineSync.question("📁 Enter the folder path containing images: ").trim();
const targetFormat = readlineSync
  .question("🎯 Enter the target format (avif/webp/jpg/png): ")
  .trim()
  .toLowerCase();

// --- Validate format ---
const supportedFormats = ["avif", "webp", "jpg", "jpeg", "png"];
if (!supportedFormats.includes(targetFormat)) {
  console.error("❌ Unsupported format. Please choose from avif, webp, jpg, or png.");
  process.exit(1);
}

// --- Validate folder ---
if (!fs.existsSync(inputDir)) {
  console.error("❌ Folder does not exist!");
  process.exit(1);
}

const outputDir = path.join(inputDir, "converted");
await fs.ensureDir(outputDir);

console.log(`\n🚀 Starting conversion to .${targetFormat.toUpperCase()} ...\n`);

const files = fs.readdirSync(inputDir);
const supported = [".jpg", ".jpeg", ".png", ".webp", ".tiff", ".avif"];

let convertedCount = 0;

for (const file of files) {
  const ext = path.extname(file).toLowerCase();
  const base = path.basename(file, ext);

  if (!supported.includes(ext)) continue;

  const inputPath = path.join(inputDir, file);
  const outputPath = path.join(outputDir, `${base}.${targetFormat}`);

  try {
    // let options = {};
    // switch (targetFormat) {
    //   case "avif":
    //     options = { quality: 80, speed: 3 };
    //     break;
    //   case "webp":
    //     options = { quality: 85 };
    //     break;
    //   case "jpg":
    //   case "jpeg":
    //     options = { quality: 85, mozjpeg: true };
    //     break;
    //   case "png":
    //     options = { compressionLevel: 9 };
    //     break;
    // }

    await sharp(inputPath).toFormat(targetFormat).toFile(outputPath);

    console.log(`✅ ${file} → ${base}.${targetFormat}`);
    convertedCount++;
  } catch (err) {
    console.error(`❌ Failed to convert ${file}:`, err.message);
  }
}

if (convertedCount > 0)
  console.log(`\n🎉 Conversion complete! ${convertedCount} file(s) saved in: ${outputDir}`);
else
  console.log("⚠️ No supported image files found for conversion.");
