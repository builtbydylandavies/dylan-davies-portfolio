import sharp from "sharp";
import { writeFileSync } from "fs";

// Generate ICO from SVG
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a0a0a"/>
      <stop offset="100%" stop-color="#050505"/>
    </linearGradient>
    <linearGradient id="fg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#dc2626"/>
      <stop offset="100%" stop-color="#991b1b"/>
    </linearGradient>
  </defs>
  <rect width="32" height="32" rx="4" fill="url(#bg)"/>
  <rect x="0.5" y="0.5" width="31" height="31" rx="3.5" fill="none" stroke="#1f1f1f" stroke-width="1"/>
  <text x="16" y="22.5" text-anchor="middle" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="18" font-weight="700" fill="url(#fg)" letter-spacing="-0.5px">DD</text>
</svg>
`;

async function generateFavicon() {
  try {
    // Generate PNG at multiple sizes for ICO
    const sizes = [16, 32, 48];
    const pngBuffers = await Promise.all(
      sizes.map((size) =>
        sharp(Buffer.from(svg))
          .resize(size, size)
          .png()
          .toBuffer()
      )
    );

    // Create ICO file
    // ICO format: header (6 bytes) + directory entries (16 bytes each) + image data
    const header = Buffer.alloc(6);
    header.writeUInt16LE(0, 0); // Reserved (0)
    header.writeUInt16LE(1, 2); // Type (1 = ICO)
    header.writeUInt16LE(sizes.length, 4); // Number of images

    const dirEntries = [];
    let offset = 6 + sizes.length * 16;

    for (let i = 0; i < sizes.length; i++) {
      const size = sizes[i];
      const pngBuffer = pngBuffers[i];
      const entry = Buffer.alloc(16);
      entry.writeUInt8(size === 256 ? 0 : size, 0); // Width (0 = 256)
      entry.writeUInt8(size === 256 ? 0 : size, 1); // Height (0 = 256)
      entry.writeUInt8(0, 2); // Color palette (0 = no palette)
      entry.writeUInt8(0, 3); // Reserved
      entry.writeUInt16LE(1, 4); // Color planes
      entry.writeUInt16LE(32, 6); // Bits per pixel
      entry.writeUInt32LE(pngBuffer.length, 8); // Size of image data
      entry.writeUInt32LE(offset, 12); // Offset of image data
      dirEntries.push(entry);
      offset += pngBuffer.length;
    }

    const icoBuffer = Buffer.concat([header, ...dirEntries, ...pngBuffers]);
    writeFileSync("public/favicon.ico", icoBuffer);
    console.log("favicon.ico generated successfully");
  } catch (error) {
    console.error("Error generating favicon:", error);
    process.exit(1);
  }
}

generateFavicon();