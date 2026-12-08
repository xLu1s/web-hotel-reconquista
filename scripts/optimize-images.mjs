/**
 * Copia las fotografías del propio Hotel Reconquista (hotelreconquista.es),
 * les quita los metadatos y las deja a un tamaño razonable.
 * Astro genera después AVIF y WebP en el build.
 *
 * Origen de cada archivo: wp-content/uploads del sitio del hotel.
 */
import { mkdir, copyFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const srcDir = "/tmp/hotel/img";
const outDir = path.resolve("src/assets/photos");
const publicDir = path.resolve("public");

await mkdir(outDir, { recursive: true });
await mkdir(publicDir, { recursive: true });

const jobs = [
  ["hero105.jpg", "hero.jpg", 1800],
  ["fachada.jpg", "fachada.jpg", 1665],
  ["home002.jpg", "puente.jpg", 1800],
  ["c003.jpg", "ciudad.jpg", 1800],
  ["home007.jpg", "lobby.jpg", 1800],
  ["sabores.jpg", "sabores.jpg", 1600],
  ["cafe.jpg", "terraza.jpg", 1400],
  ["r088.jpg", "buffet.jpg", 1600],
  ["r016.jpg", "vending.jpg", 1600],
  ["room-dui.jpg", "room-dui.jpg", 1600],
  ["room-doble.jpg", "room-twin.jpg", 1600],
  ["room-1.jpg", "room-extra1.jpg", 1600],
  ["room-2.jpg", "room-extra2.jpg", 1600],
  ["room-suite.jpg", "room-suite.jpg", 1600],
  ["r045.jpg", "suite-salon.jpg", 1600],
  ["disco.jpg", "disco.jpg", 1600],
  ["r067.jpg", "gimnasio.jpg", 1600],
  ["biz.jpg", "business.jpg", 1600],
  ["r029.jpg", "despacho.jpg", 1600],
  ["bridge.jpg", "puente-obra.jpg", 1400],
  ["r022.jpg", "cafe.jpg", 1400],
];

for (const [from, to, width] of jobs) {
  await sharp(path.join(srcDir, from))
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(path.join(outDir, to));
}

const suite = sharp(path.join(srcDir, "room-suite.jpg")).rotate();
const meta = await suite.metadata();
const left = Math.round(meta.width * 0.46);
const top = Math.round(meta.height * 0.18);
const cropW = Math.round(meta.width * 0.52);
const cropH = Math.round(meta.height * 0.7);
await sharp(path.join(srcDir, "room-suite.jpg"))
  .rotate()
  .extract({ left, top, width: cropW, height: cropH })
  .resize({ width: 1400, withoutEnlargement: true })
  .jpeg({ quality: 78, mozjpeg: true })
  .toFile(path.join(outDir, "room-standard.jpg"));

await copyFile(path.join(srcDir, "logo.png"), path.join(publicDir, "logo.png"));
await sharp(path.join(srcDir, "logo.png"))
  .resize(180, 180, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(publicDir, "apple-touch-icon.png"));
await sharp(path.join(srcDir, "logo.png"))
  .resize(32, 32, { fit: "contain", background: { r: 35, g: 33, b: 31, alpha: 1 } })
  .png()
  .toFile(path.join(publicDir, "favicon.png"));

const hero = await sharp(path.join(outDir, "hero.jpg"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .toBuffer();

const overlay = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.35" stop-color="#23211F" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#23211F" stop-opacity="0.82"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <text x="72" y="470" fill="#D2A03C" font-family="Arial Narrow, Arial, sans-serif" font-size="22" letter-spacing="6">ALCOY · DESDE 1968</text>
  <text x="72" y="545" fill="#F1EADF" font-family="Georgia, serif" font-size="68">Hotel Reconquista</text>
</svg>`);

await sharp(hero)
  .composite([{ input: overlay, top: 0, left: 0 }])
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(path.join(publicDir, "og.jpg"));

console.log("images ready", meta.width, meta.height, "crop", left, top, cropW, cropH);
