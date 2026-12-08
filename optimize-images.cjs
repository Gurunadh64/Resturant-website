const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const folder = path.join(__dirname, 'public', 'images');

const files = [
  'restaurant-exterior-entrance.jpg',
  'restaurant-interior-hall.jpg',
  'restaurant-dining-atmosphere.jpg'
];

async function optimize() {
  for (const file of files) {
    const input = path.join(folder, file);
    const output = path.join(
      folder,
      file.replace(/\.jpg$/i, '.webp')
    );

    const originalSize = fs.statSync(input).size;

    await sharp(input)
      .webp({ quality: 78, effort: 6 })
      .toFile(output);

    const newSize = fs.statSync(output).size;

    console.log(`\n${file}`);
    console.log(`Original: ${(originalSize / 1024).toFixed(2)} KB`);
    console.log(`WebP: ${(newSize / 1024).toFixed(2)} KB`);
    console.log(
      `Saved: ${((1 - newSize / originalSize) * 100).toFixed(1)}%`
    );
  }
}

optimize().catch(console.error);
