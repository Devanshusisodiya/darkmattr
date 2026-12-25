// Every file in this folder becomes a menu section: its own text, then its posts.
export default {
  layout: "section.njk",
  permalink: (data) => `/${data.page.fileSlug}/`,
};
