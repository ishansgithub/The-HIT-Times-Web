/**
 * Next.js 14 assumes every Google Fonts file URL ends in .woff2/.woff/etc.
 * Google sometimes returns extensionless /l/font?kit=... URLs, which makes
 * next/font crash during `next build`:
 *   TypeError: Cannot read properties of null (reading '1')
 *
 * This patch keeps the existing behavior when the URL has an extension, and
 * falls back to woff2 when it does not. Safe to run more than once.
 */
const fs = require("fs");
const path = require("path");

const loaderPath = path.join(
  __dirname,
  "..",
  "node_modules",
  "next",
  "dist",
  "compiled",
  "@next",
  "font",
  "dist",
  "google",
  "loader.js"
);

const original =
  "const ext = /\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)[1];";
const patched = `const pathname = googleFontFileUrl.split(/[?#]/, 1)[0];
            const extMatch = /\\.(woff|woff2|eot|ttf|otf)$/.exec(pathname);
            const ext = extMatch ? extMatch[1] : "woff2";`;

if (!fs.existsSync(loaderPath)) {
  console.warn(
    "[patch-next-google-fonts] next/font loader not found; skip patch."
  );
  process.exit(0);
}

const source = fs.readFileSync(loaderPath, "utf8");

if (source.includes('const ext = extMatch ? extMatch[1] : "woff2";')) {
  process.exit(0);
}

if (!source.includes(original)) {
  console.error(
    "[patch-next-google-fonts] Unexpected next/font loader contents; patch not applied."
  );
  process.exit(1);
}

fs.writeFileSync(loaderPath, source.replace(original, patched));
console.log(
  "[patch-next-google-fonts] Patched next/font to accept extensionless Google Fonts URLs."
);
