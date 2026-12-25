import { HtmlBasePlugin } from "@11ty/eleventy";
import { feedPlugin } from "@11ty/eleventy-plugin-rss";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import site from "./content/_data/site.js";
import { isDraftSection, sectionOf } from "./sections.js";

export default function (config) {
  config.addPlugin(HtmlBasePlugin);
  config.addPlugin(syntaxHighlight);
  config.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: { name: "posts", limit: 20 },
    metadata: {
      language: "en",
      title: site.title,
      subtitle: site.description,
      base: site.url + "/", // the path prefix is added by the plugin
      author: { name: site.title },
    },
  });

  config.addPassthroughCopy({ "content/assets": "assets" });

  // Drafts, and posts in a draft section, show up in `npm run dev` but never in a real build.
  config.addPreprocessor("drafts", "md", (data) => {
    const building = process.env.ELEVENTY_RUN_MODE === "build";
    if (building && (data.draft || isDraftSection(sectionOf(data.section)))) return false;
  });

  config.addCollection("posts", (api) => api.getFilteredByGlob("content/writing/*.md"));

  // Menu sections after About and Writing: lowest `order` first, then by title.
  config.addCollection("sections", (api) =>
    api.getFilteredByGlob("content/pages/*.md").sort((a, b) =>
      (a.data.order ?? 10) - (b.data.order ?? 10) || String(a.data.title).localeCompare(String(b.data.title))));

  config.addFilter("sectionOf", sectionOf);
  config.addFilter("inSection", (posts, slug) => posts.filter((post) => sectionOf(post.data.section) === slug));
  config.addFilter("longDate", (d) =>
    d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }));
  config.addFilter("isoDate", (d) => d.toISOString().slice(0, 10));

  return {
    pathPrefix: site.base,
    markdownTemplateEngine: false, // so {{ }} in posts and code blocks is left alone
    dir: { input: "content", output: "_site" },
  };
}
