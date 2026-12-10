// Ambil gambar (certificate) dari PDF "my sertifikat.pdf",
// perkecil, lalu simpan sebagai PNG untuk pratinjau di website.
import fs from 'node:fs';
import zlib from 'node:zlib';

const [src, out, maxW = '1200'] = process.argv.slice(2);
const buf = fs.readFileSync(src);
const s = buf.toString('latin1');

// Cari objek gambar
const imgHeader = s.indexOf('/Subtype /Image');
if (imgHeader < 0) throw new Error('Tidak ada gambar di PDF');
const startKey = s.indexOf('stream', imgHeader);
const sStart = s.indexOf('stream', imgHeader) + 'stream'.length;
const dataStart = s.startsWith('\r\n', sStart) ? sStart + 2 : sStart + 1;
const endIdx = s.indexOf('endstream', dataStart);
const compressed = buf.subarray(dataStart, endIdx);

const w = Number(/\/Width (\d+)/.exec(s.slice(imgHeader, imgHeader + 400))[1]);
const h = Number(/\/Height (\d+)/.exec(s.slice(imgHeader, imgHeader + 400))[1]);
console.log(`sumber gambar: ${w}x${h}`);

const raw = zlib.inflateSync(compressed);
const expected = w * h * 3;
console.log(`data RGB: ${raw.length} byte (harus ${expected})`);
if (raw.length < expected) throw new Error('Ukuran piksel tidak cocok');

// Perkecil dengan box filter
const targetW = Math.min(Number(maxW), w);
const scale = w / targetW;
const targetH = Math.round(h / scale);
const outBuf = Buffer.alloc(targetW * targetH * 3);

for (let y = 0; y < targetH; y++) {
  const sy0 = Math.floor(y * scale);
  const sy1 = Math.min(h, Math.max(sy0 + 1, Math.floor((y + 1) * scale)));
  for (let x = 0; x < targetW; x++) {
    const sx0 = Math.floor(x * scale);
    const sx1 = Math.min(w, Math.max(sx0 + 1, Math.floor((x + 1) * scale)));
    let r = 0, g = 0, b = 0, n = 0;
    for (let sy = sy0; sy < sy1; sy++) {
      let p = (sy * w + sx0) * 3;
      for (let sx = sx0; sx < sx1; sx++, p += 3) {
        r += raw[p]; g += raw[p + 1]; b += raw[p + 2]; n++;
      }
    }
    const o = (y * targetW + x) * 3;
    outBuf[o] = Math.round(r / n);
    outBuf[o + 1] = Math.round(g / n);
    outBuf[o + 2] = Math.round(b / n);
  }
}

// PNG encoder sederhana
const crcTable = new Int32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});
const crc32 = (b) => {
  let c = -1;
  for (let i = 0; i < b.length; i++) c = crcTable[(c ^ b[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
};

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(targetW, 0);
ihdr.writeUInt32BE(targetH, 4);
ihdr[8] = 8;   // bit depth
ihdr[9] = 2;   // RGB
ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

const rowLen = targetW * 3;
const scan = Buffer.alloc((rowLen + 1) * targetH);
for (let y = 0; y < targetH; y++) {
  scan[y * (rowLen + 1)] = 0;
  outBuf.copy(scan, y * (rowLen + 1) + 1, y * rowLen, (y + 1) * rowLen);
}

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', zlib.deflateSync(scan, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
]);

fs.writeFileSync(out, png);
console.log(`tersimpan: ${out} (${targetW}x${targetH}, ${(png.length / 1024).toFixed(0)} KB)`);
