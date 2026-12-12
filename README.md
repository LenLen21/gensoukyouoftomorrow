# Gensokyo of Tomorrow

Source for https://gensoukyouoftomorrow.xyz, Mastivo's blog and wiki.

## Editing (phone or computer)

Go to https://gensoukyouoftomorrow.xyz/admin/ and sign in with your GitHub token.
Every time you save, the site rebuilds by itself and updates in a minute or two.

You can also edit the Markdown files directly on GitHub (pencil icon).

## Where things live

- `src/posts/`: blog posts, one Markdown file each (`2026-12-20-my-post.md`)
- `src/wiki/`: wiki pages, one Markdown file each (`averi-hopewell.md`)
- `images/`: pictures
- `src/style.css`: the whole look (colors at the top)
- `src/_includes/`: page templates
- `src/_data/site.json`: site title, tagline, footer
- `admin/`: the editor (Sveltia CMS)
- `CNAME`: keeps the custom domain connected. Don't delete it.

## How it works

Eleventy turns the Markdown into plain HTML, and the GitHub Actions workflow in
`.github/workflows/deploy.yml` publishes it to GitHub Pages after every commit.
Everything is plain text in this repo, so downloading it (Code → Download ZIP)
is a full backup.

## Never rename a page once it's online

The file name is the page's address (`averi-hopewell.md` → `/wiki/averi-hopewell.html`).
