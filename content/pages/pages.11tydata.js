// Every file in this folder becomes a page and a menu item.
export default {
  layout: "page.njk",
  permalink: (data) => `/${data.page.fileSlug}/`,
};
