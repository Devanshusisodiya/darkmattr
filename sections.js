import { existsSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

// Entries live at content/sections/<section>/<entry>/index.md, nested to any depth.
const ROOT = "./content/sections";

// "./content/sections/fafo/first/index.md" -> "/fafo/first/"
export const urlOf = (inputPath) => dirname(inputPath).slice(ROOT.length) + "/";

export const parentOf = (url) => url.replace(/[^/]+\/$/, "");

// Hidden if the entry, or anything above it, is a draft or has been deleted.
export function isHidden(inputPath) {
  for (let dir = dirname(inputPath); dir.length > ROOT.length; dir = dirname(dir)) {
    const file = `${dir}/index.md`;
    if (!existsSync(file)) return true;
    const frontMatter = readFileSync(file, "utf8").split(/^---\s*$/m)[1] || "";
    if (/^draft:\s*true\s*$/m.test(frontMatter)) return true;
  }
  return false;
}
