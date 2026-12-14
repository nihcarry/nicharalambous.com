/**
 * Rendered HTML must not contain an em dash. Published essays still have them
 * in Sanity. This pass only rewrites the built files, not the dataset.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("out");

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

const SCRIPT = /<script\b[^>]*>[\s\S]*?<\/script>/gi;

function stripText(html) {
  return html
    .replaceAll("&mdash;", ", ")
    .replaceAll("&#8212;", ", ")
    .replace(/&#x2014;/gi, ", ")
    .replace(/\s*\u2014\s*/g, ", ");
}

/** Leave RSC flight rows and other scripts untouched. Their byte lengths are fixed. */
function strip(html) {
  let out = "";
  let last = 0;
  for (const match of html.matchAll(SCRIPT)) {
    const start = match.index ?? 0;
    out += stripText(html.slice(last, start));
    out += match[0];
    last = start + match[0].length;
  }
  return out + stripText(html.slice(last));
}

let changed = 0;
for (const file of await htmlFiles(root)) {
  const html = await readFile(file, "utf8");
  const next = strip(html);
  if (next !== html) {
    await writeFile(file, next);
    changed += 1;
  }
}
console.log(`Stripped em dashes from ${changed} HTML files.`);
