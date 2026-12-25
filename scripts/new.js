import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const [title = "", section = "writing"] = process.argv.slice(2);
const slug = title.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
if (!slug) {
  console.error('Usage: npm run new "Post Title" [section]');
  process.exit(1);
}
const parent = `content/sections/${section}`;
if (!existsSync(`${parent}/index.md`)) {
  console.error(`There is no section at ${parent}`);
  process.exit(1);
}
const file = `${parent}/${slug}/index.md`;
if (existsSync(file)) {
  console.error(`${file} already exists`);
  process.exit(1);
}
const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
mkdirSync(`${parent}/${slug}`, { recursive: true });
writeFileSync(file, `---\ntitle: ${JSON.stringify(title)}\ndate: ${date}\ndraft: true\n---\n\n`);
console.log(`Created ${file}`);
