import { FEEDS } from "./feeds.js";
import { readFeed } from "./news.js";

// Her kaynağı tek tek dener: npm run kaynaklar
const results = await Promise.allSettled(FEEDS.map(readFeed));
results.forEach((result, index) => {
  const { source, category, url } = FEEDS[index];
  const articles = result.value ?? [];
  const newest = articles.map((article) => article.date).sort().at(-1);
  const detail = articles.length
    ? `${articles.length} haber, en yenisi ${newest}`
    : `haber yok (${result.reason?.message ?? "boş akış"})`;
  console.log(`${articles.length ? "TAMAM" : "SORUN"}  ${source} / ${category}: ${detail}  ${url}`);
});
