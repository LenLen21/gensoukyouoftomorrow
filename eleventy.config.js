// Eleventy turns the Markdown in src/ into the plain HTML site in _site/.
// GitHub Actions runs this automatically on every commit.
// English pages live in src/, Japanese pages in src/ja/ (same file names).

const MONTHS = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

export default function (eleventyConfig) {
  // Files copied as they are
  eleventyConfig.addPassthroughCopy({ "src/style.css": "style.css" });
  eleventyConfig.addPassthroughCopy({ "images": "images" });
  eleventyConfig.addPassthroughCopy({ "admin": "admin" });
  eleventyConfig.addPassthroughCopy({ "CNAME": "CNAME" });

  // Dates (always read in UTC so a post never shows the day before)
  eleventyConfig.addFilter("readableDate", (d, lang) => {
    const date = new Date(d);
    const y = date.getUTCFullYear(), m = date.getUTCMonth(), day = date.getUTCDate();
    if (lang === "ja") return `${y}年${m + 1}月${day}日`;
    return `${MONTHS[m]} ${day}, ${y}`;
  });
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("head", (list, n) => (list || []).slice(0, n));

  // Address of the same page in the other language, or that language's home page
  // if the page hasn't been translated yet.
  eleventyConfig.addFilter("otherLang", (url, lang, all) => {
    const target = lang === "ja" ? (url.replace(/^\/ja(?=\/)/, "") || "/") : "/ja" + url;
    const exists = (all || []).some((p) => p.url === target);
    return { url: exists ? target : (lang === "ja" ? "/" : "/ja/"), exists };
  });

  let markdown;
  eleventyConfig.amendLibrary("md", (md) => {
    markdown = md;
    // An image with a title becomes a Wikipedia-style thumbnail:
    // ![alt text](/images/file.jpg "Caption shown under the picture")
    const defaultImage = md.renderer.rules.image;
    md.renderer.rules.image = (tokens, idx, options, env, self) => {
      const token = tokens[idx];
      const caption = token.attrGet("title");
      if (!caption) return defaultImage(tokens, idx, options, env, self);
      token.attrs = token.attrs.filter(([name]) => name !== "title");
      const img = defaultImage(tokens, idx, options, env, self);
      return `<figure class="thumb">${img}<figcaption>${md.utils.escapeHtml(caption)}</figcaption></figure>`;
    };
  });
  // Lets short fields (notice, infobox values) use **bold**, *italics* and links
  eleventyConfig.addFilter("mdInline", (text) => (text ? markdown.renderInline(String(text)) : ""));

  const byDate = (a, b) => b.date - a.date;
  const byTitle = (a, b) => a.data.title.localeCompare(b.data.title);
  eleventyConfig.addCollection("posts", (api) => api.getFilteredByGlob("src/posts/*.md").sort(byDate));
  eleventyConfig.addCollection("posts_ja", (api) => api.getFilteredByGlob("src/ja/posts/*.md").sort(byDate));
  eleventyConfig.addCollection("wiki", (api) => api.getFilteredByGlob("src/wiki/*.md").sort(byTitle));
  eleventyConfig.addCollection("wiki_ja", (api) => api.getFilteredByGlob("src/ja/wiki/*.md").sort(byTitle));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
