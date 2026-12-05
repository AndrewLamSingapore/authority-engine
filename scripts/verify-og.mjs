import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { inflateSync } from 'node:zlib';

// Use the reviewed, version-controlled share image unchanged.
// A build never downloads fonts, compiles native renderers or regenerates it.
const filename = fileURLToPath(new URL('../public/og-preview.png', import.meta.url));
const png = readFileSync(filename);
const fail = () => { throw new Error('Invalid reviewed OpenGraph PNG'); };
if (png.length < 45 || !png.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) fail();
let offset = 8;
let header = false;
let ended = false;
const data = [];
while (offset + 12 <= png.length) {
  const length = png.readUInt32BE(offset);
  const type = png.toString('ascii', offset + 4, offset + 8);
  const end = offset + length + 12;
  if (end > png.length) fail();
  const chunk = png.subarray(offset + 8, end - 4);
  if (!header) {
    if (type !== 'IHDR' || length !== 13 || chunk.readUInt32BE(0) !== 1200 || chunk.readUInt32BE(4) !== 630) fail();
    header = true;
  } else if (type === 'IDAT') data.push(chunk);
  if (type === 'IEND') {
    if (length !== 0 || end !== png.length) fail();
    ended = true;
    break;
  }
  offset = end;
}
if (!header || !ended || !data.length || !inflateSync(Buffer.concat(data), { maxOutputLength: 8 * 1024 * 1024 }).length) fail();
console.log('Verified existing 1200 × 630 OpenGraph PNG; no native rendering required.');
