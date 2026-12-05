// Winter Meridian — make.fun news-image-20261205 entry.
// Validates the bundled front-page image and copies it byte-for-byte to
// $MAKEFUN_OUTPUT_DIR/entry.png (default /output). Node 22 stdlib only,
// no network, deterministic: the same input bytes always produce the
// same output bytes.
import { createHash } from "node:crypto";
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const SRC = new URL("./entry.png", import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT = join(OUT_DIR, "entry.png");
const MAX_BYTES = 1_048_576;

function fail(message: string): never {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

const buf = readFileSync(SRC);

// PNG magic: 89 50 4E 47 0D 0A 1A 0A
const MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (buf.length < 8 || !buf.subarray(0, 8).equals(MAGIC)) {
  fail("entry.png is not a PNG (bad magic bytes)");
}
if (buf.length > MAX_BYTES) {
  fail(`entry.png is ${buf.length} bytes, over the 1 MiB limit`);
}

// First chunk must be IHDR: length 13, type "IHDR", then width, height,
// bit depth, colour type.
if (buf.length < 33 || buf.readUInt32BE(8) !== 13 || buf.toString("ascii", 12, 16) !== "IHDR") {
  fail("entry.png has no IHDR chunk first");
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
const bitDepth = buf[24];
const colourType = buf[25];
if (width > 1024 || height > 1024) {
  fail(`image is ${width}x${height}, over the 1024x1024 limit`);
}
if (bitDepth !== 8) {
  fail(`bit depth is ${bitDepth}, expected 8`);
}
if (colourType !== 2 && colourType !== 6) {
  fail(`colour type is ${colourType}, expected 2 (RGB) or 6 (RGBA)`);
}

// IEND trailer: last 12 bytes are 00 00 00 00 "IEND" + CRC.
if (
  buf.length < 12 ||
  buf.readUInt32BE(buf.length - 12) !== 0 ||
  buf.toString("ascii", buf.length - 8, buf.length - 4) !== "IEND"
) {
  fail("entry.png has no IEND trailer");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, buf);
chmodSync(OUT, 0o644);

const sha256 = createHash("sha256").update(buf).digest("hex");
console.log(
  `OK entry.png ${width}x${height} ${buf.length} bytes sha256=${sha256} -> ${OUT}`,
);
