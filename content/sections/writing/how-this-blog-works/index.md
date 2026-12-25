---
title: How This Blog Works
date: 2026-12-26
draft: false
description: Markdown files, one build step, no JavaScript.
---
Every post here is a Markdown file in a Git repository. Pushing to `main` builds the site and puts it on GitHub Pages.

The build is [Eleventy](https://www.11ty.dev), which turns a folder of Markdown into a folder of HTML. The pages load one stylesheet, a few font files and no JavaScript.

## Writing a post

One command creates the file with today's date and marks it as a draft:

```bash
npm run new "Some Title"
```

Drafts show up when I run the site locally, but a real build skips them. This is the whole check:

```js
config.addPreprocessor("drafts", "md", (data) => {
  const building = process.env.ELEVENTY_RUN_MODE === "build";
  if (data.draft && building) return false;
});
```

When a post is ready, I delete the `draft: true` line and push.
