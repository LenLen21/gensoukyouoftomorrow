# Gensokyo of Tomorrow — site files

Plain HTML + one CSS file. No build tools, nothing to install.

## Folder layout

- `index.html`: blog front page (newest post on top)
- `archive.html`: list of every post
- `posts/`: one HTML file per post
- `wiki/`: wiki pages (`wiki/index.html` lists them)
- `style.css`: the whole theme (colors are at the top)
- `POST-TEMPLATE.html`: copy this to start a new post

## Writing a new post

1. Copy `POST-TEMPLATE.html` into `posts/` and rename it like `2026-12-20-my-post.html`
   (date first, lowercase, dashes, no spaces).
2. Replace `POST TITLE` (in two places), the date, and the paragraphs.
3. In `index.html`, copy one `<article class="post">` block, paste it **above** the others,
   and change the title, date, short summary and link.
4. Add one line to `archive.html` and to "Recent posts" in the `index.html` sidebar.
5. Upload or push the folder.

## Adding a wiki page

Copy `wiki/averi-hopewell.html`, rename it, replace the content, keep the
"not official Touhou canon" notice, then link it from `wiki/index.html`
and the Wiki box in the `index.html` sidebar.

## Previewing on your computer

The links start with `/`, so opening the files by double-clicking won't
load the CSS correctly. Run a tiny local server from inside this folder instead:

    python -m http.server 8000

then open http://localhost:8000

## Never rename a page once it's online

Other sites and search engines remember the address.
