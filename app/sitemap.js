import fs from "fs";
import path from "path";

export const dynamic = "force-static";
const ORIGIN = "https://touchwoodblissweddings.com";

// Every content/<slug>.meta.json is a page, so new pages show up here automatically.
export default function sitemap() {
  const slugs = fs
    .readdirSync(path.join(process.cwd(), "content"))
    .filter((f) => f.endsWith(".meta.json"))
    .map((f) => f.replace(".meta.json", ""));
  const now = new Date();
  const main = new Set(["about", "blogs", "contact", "gallery", "destination-weddings", "classicweddings", "craftedweddings", "heartcraftedweddings", "ourmagic"]);
  return [
    { url: `${ORIGIN}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...slugs
      .filter((s) => s !== "index")
      .map((s) => ({ url: `${ORIGIN}/${s}`, lastModified: now, changeFrequency: main.has(s) ? "monthly" : "yearly", priority: main.has(s) ? 0.8 : 0.6 })),
  ];
}
