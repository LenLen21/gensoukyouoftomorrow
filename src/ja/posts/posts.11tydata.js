import path from "node:path";

// 2026-12-11-site-is-up.md -> /ja/posts/2026-12-11-site-is-up.html
// Give a translated post the SAME file name as the English one so the language switch finds it.
export default {
  layout: "post.njk",
  permalink: (data) => `/ja/posts/${path.basename(data.page.inputPath, ".md")}.html`,
};
