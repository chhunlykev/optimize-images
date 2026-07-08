const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const INPUT_DIR = "./input";
const OUTPUT_DIR = "./output";

// Configuration
const MAX_WIDTH = 2000;
const QUALITY = 80;

if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR);
}

async function optimizeImage(file) {
    const inputPath = path.join(INPUT_DIR, file);
    const outputPath = path.join(
        OUTPUT_DIR,
        path.parse(file).name + ".webp"
    );

    try {
        const metadata = await sharp(inputPath).metadata();

        let resizeOptions = {};

        if (metadata.width > MAX_WIDTH) {
            resizeOptions.width = MAX_WIDTH;
        }

        await sharp(inputPath)
            .rotate() // Auto-rotate based on EXIF
            .resize({
                ...resizeOptions,
                withoutEnlargement: true,
            })
            .webp({
                quality: QUALITY,
                effort: 6,
            })
            .toFile(outputPath);

        const originalSize = fs.statSync(inputPath).size;
        const optimizedSize = fs.statSync(outputPath).size;

        const reduction =
            ((originalSize - optimizedSize) / originalSize) * 100;

        console.log(`
${file}
Original : ${(originalSize / 1024 / 1024).toFixed(2)} MB
Optimized: ${(optimizedSize / 1024 / 1024).toFixed(2)} MB
Reduced  : ${reduction.toFixed(1)}%
`);
    } catch (err) {
        console.error(`Error processing ${file}:`, err.message);
    }
}

async function main() {
    const files = fs
        .readdirSync(INPUT_DIR)
        .filter((file) => /\.(jpg|jpeg)$/i.test(file));

    for (const file of files) {
        await optimizeImage(file);
    }

    console.log("✅ All images optimized.");
}

main();