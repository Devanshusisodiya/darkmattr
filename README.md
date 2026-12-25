# darkmattr

Personal blog, built with [Eleventy](https://www.11ty.dev) and deployed to GitHub Pages on every push to `main`.

## Write

    npm install
    npm run new "Post Title"        # creates a draft in Writing
    npm run new "Post Title" fafo   # or in another section
    npm run dev                # preview at http://localhost:8080

Remove `draft: true` from the post and push to publish it.

## Write in the browser

Sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub and open this repository. Saves are commits, so they deploy like any push. The editor is configured in `.pages.yml`.

## Edit

- `content/index.md`: about page
- `content/sections/`: menu sections, one folder each. Entries are folders inside them, nested to any depth.
- `content/_data/site.js`: name, description, footer links
- `content/assets/style.css`: colors and type

## Deploy

In the repository on GitHub, set Settings > Pages > Source to **GitHub Actions**. The site works at `name.github.io` and at `name.github.io/repo` without changes.
