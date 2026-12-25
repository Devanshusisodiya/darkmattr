import { existsSync, readFileSync } from "node:fs";

const fileFor = (slug) => `content/pages/${slug}.md`;

// A post's `section` is the filename of an entry in content/pages.
// No section, or one that was deleted, means Writing.
export function sectionOf(value) {
  const slug = String(value || "").split("/").pop().replace(/\.md$/, "");
  return slug && existsSync(fileFor(slug)) ? slug : "writing";
}

export function isDraftSection(slug) {
  if (!existsSync(fileFor(slug))) return false;
  const frontMatter = readFileSync(fileFor(slug), "utf8").split(/^---\s*$/m)[1] || "";
  return /^draft:\s*true\s*$/m.test(frontMatter);
}
