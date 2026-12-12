import path from "node:path";

// averi-hopewell.md -> /wiki/averi-hopewell.html
export default {
  layout: "wiki.njk",
  permalink: (data) => `/wiki/${path.basename(data.page.inputPath, ".md")}.html`,
};
