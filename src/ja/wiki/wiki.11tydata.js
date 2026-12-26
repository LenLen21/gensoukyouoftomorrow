import path from "node:path";

// averi-hopewell.md -> /ja/wiki/averi-hopewell.html
// Give a translated page the SAME file name as the English one so the language switch finds it.
export default {
  layout: "wiki.njk",
  permalink: (data) => `/ja/wiki/${path.basename(data.page.inputPath, ".md")}.html`,
};
