import path from "node:path";

// Keeps the date in the address: 2026-12-11-site-is-up.md -> /posts/2026-12-11-site-is-up.html
export default {
  layout: "post.njk",
  permalink: (data) => `/posts/${path.basename(data.page.inputPath, ".md")}.html`,
};
