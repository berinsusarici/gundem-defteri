import { FEEDS } from "./feeds.js";
import { parseFeed } from "./parse.js";

const PER_FEED = 20;

export async function readFeed(feed) {
  const response = await fetch(feed.url, {
    headers: { "User-Agent": "GundemDefteri/1.0 (RSS okuyucu)" },
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error(`${feed.url}: ${response.status}`);
  return parseFeed(await response.text(), feed).slice(0, PER_FEED);
}

// Bir akış bozuksa diğerleri çalışmaya devam eder.
export async function getNews() {
  const results = await Promise.allSettled(FEEDS.map(readFeed));
  const byUrl = new Map();
  for (const result of results) {
    if (result.status === "rejected") {
      console.warn("Akış okunamadı:", result.reason.message);
      continue;
    }
    for (const article of result.value) {
      // Aynı haber hem manşette hem kategorisinde varsa kategorideki kalır.
      const known = byUrl.get(article.url);
      if (!known || known.category === "Gündem") byUrl.set(article.url, article);
    }
  }
  if (!byUrl.size) throw new Error("Hiçbir haber kaynağına ulaşılamadı.");
  return [...byUrl.values()].sort((a, b) => b.date.localeCompare(a.date));
}
