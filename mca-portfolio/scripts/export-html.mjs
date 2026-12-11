import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const assetsDir = path.join(distDir, "assets");

let html = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
const files = fs.readdirSync(assetsDir);
const cssFile = files.find((f) => f.endsWith(".css"));
const jsFile = files.find((f) => f.endsWith(".js"));

if (!cssFile || !jsFile) {
  throw new Error("Missing built CSS or JS in dist/assets. Run `npm.cmd run build` first.");
}

const css = fs.readFileSync(path.join(assetsDir, cssFile), "utf8");
const js = fs
  .readFileSync(path.join(assetsDir, jsFile), "utf8")
  .replace(/<\/script>/gi, "<\\/script>");

html = html.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`);
html = html.replace(
  /<script type="module"[^>]*><\/script>/,
  () => `<script type="module">${js}</script>`
);

const outPath = path.resolve("portfolio-prototype.html");
fs.writeFileSync(outPath, html, "utf8");
console.log(`Generated ${outPath} (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
