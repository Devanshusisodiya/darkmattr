import { sectionOf } from "../../sections.js";

export default {
  layout: "post.njk",
  permalink: (data) => `/${sectionOf(data.section)}/${data.page.fileSlug}/`,
};
