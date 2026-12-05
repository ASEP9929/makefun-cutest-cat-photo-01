// Cutest Cat Photo Contest — entry generator.
// Reads the pre-made 1024x1024 cat photo (entry.png) next to this file,
// validates it, and writes the exact bytes to /output/entry.png.
// The picture itself is the entry: a brand-new ginger kitten peeking
// over a cream knitted blanket in warm morning light.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const inputPath = join(here, "entry.png");
const outDir = "/output";
const outPath = join(outDir, "entry.png");

const MAX_BYTES = 1_048_576; // 1 MiB limit for the entry image
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
// PNG signature: 89 50 4E 47 0D 0A 1A 0A
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const bytes = readFileSync(inputPath);

if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a PNG file (bad magic bytes)");
}
// PNG IHDR: width at offset 16, height at offset 20 (big-endian u32).
// The chunk type at offset 12 must read "IHDR".
if (bytes.subarray(12, 16).toString("ascii") !== "IHDR") {
  throw new Error("entry.png has no IHDR chunk where expected");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  throw new Error(`expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}, got ${width}x${height}`);
}

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, bytes);
// Round-trip check: what landed in /output must match the source exactly.
const written = readFileSync(outPath);
if (!written.equals(bytes)) {
  throw new Error("round-trip mismatch: /output/entry.png differs from entry.png");
}
console.log(`wrote ${outPath} (${bytes.length} bytes, ${width}x${height})`);
