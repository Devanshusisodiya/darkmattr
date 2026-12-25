import { existsSync, writeFileSync } from "node:fs";

const title = process.argv.slice(2).join(" ").trim();
const slug = title.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
if (!slug) {
  console.error('Usage: npm run new "Post Title"');
  process.exit(1);
}
const file = `content/writing/${slug}.md`;
if (existsSync(file)) {
  console.error(`${file} already exists`);
  process.exit(1);
}
const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
writeFileSync(file, `---\ntitle: ${JSON.stringify(title)}\ndate: ${date}\ndraft: true\n---\n\n`);
console.log(`Created ${file}`);
