import { urlOf } from "../../sections.js";

export default {
  layout: "entry.njk",
  permalink: (data) => urlOf(data.page.inputPath),
};
