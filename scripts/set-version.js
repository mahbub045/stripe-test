/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");

const pkgPath = path.resolve(__dirname, "..", "package.json");
const envPath = path.resolve(process.cwd(), ".env.local");

try {
  const pkg = require(pkgPath);
  const content = `NEXT_PUBLIC_APP_VERSION=${pkg.version}\n`;
  fs.writeFileSync(envPath, content, { encoding: "utf8" });
  console.log(`Wrote ${envPath}: ${content.trim()}`);
} catch (err) {
  console.error("Failed to write .env.local with version:", err);
  process.exit(1);
}
