// url and base are filled in by the GitHub Pages workflow. Edit the rest.
export default {
  title: "darkmattr",
  description: "Notes on building software.",
  url: process.env.SITE_ORIGIN || "http://localhost:8080",
  base: (process.env.SITE_BASE || "").replace(/\/$/, "") + "/",
  // Leave a link empty to hide it from the footer.
  links: {
    GitHub: "",
    X: "",
    Email: "", // e.g. "mailto:you@example.com"
  },
};
