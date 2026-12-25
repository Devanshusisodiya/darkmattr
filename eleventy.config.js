import { HtmlBasePlugin } from "@11ty/eleventy";
import { feedPlugin } from "@11ty/eleventy-plugin-rss";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import site from "./content/_data/site.js";
import { isHidden, parentOf, urlOf } from "./sections.js";

export default function (config) {
  config.addPlugin(HtmlBasePlugin);
  config.addPlugin(syntaxHighlight);
  config.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: { name: "feed", limit: 20 },
    metadata: {
      language: "en",
      title: site.title,
      subtitle: site.description,
      base: site.url + "/", // the path prefix is added by the plugin
      author: { name: site.title },
    },
  });

  config.addPassthroughCopy({ "content/assets": "assets" });

  // Drafts, and everything inside a draft, show up in `npm run dev` but never in a real build.
  config.addPreprocessor("drafts", "md", (data) => {
    const building = process.env.ELEVENTY_RUN_MODE === "build";
    if (building && data.page.inputPath.startsWith("./content/sections/") && isHidden(data.page.inputPath)) return false;
  });

  const all = (api) => api.getFilteredByGlob("content/sections/**/*.md");
  const isSection = (item) => parentOf(urlOf(item.inputPath)) === "/";

  config.addCollection("entries", all);
  config.addCollection("feed", (api) => all(api).filter((item) => !isSection(item)));
  // Menu: lowest `order` first, then by title.
  config.addCollection("sections", (api) =>
    all(api).filter(isSection).sort((a, b) =>
      (a.data.order ?? 10) - (b.data.order ?? 10) || String(a.data.title).localeCompare(String(b.data.title))));

  config.addFilter("parentOf", parentOf);
  // Newest first.
  config.addFilter("childrenOf", (entries, url) => entries.filter((entry) => parentOf(entry.url) === url).reverse());
  config.addFilter("longDate", (d) =>
    d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }));
  config.addFilter("isoDate", (d) => d.toISOString().slice(0, 10));

  return {
    pathPrefix: site.base,
    markdownTemplateEngine: false, // so {{ }} in posts and code blocks is left alone
    dir: { input: "content", output: "_site" },
  };
}
