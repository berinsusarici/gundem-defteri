import { XMLParser } from "fast-xml-parser";

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@", textNodeName: "#text" });
const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", hellip: "…", ndash: "–", mdash: "—" };

const list = (value) => (value === undefined ? [] : [value].flat());
const text = (value) => String((value !== null && typeof value === "object" ? value["#text"] : value) ?? "");

function decode(value) {
  return value.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (match, code) => {
    if (code[0] !== "#") return NAMED[code.toLowerCase()] ?? match;
    const number = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return number > 0 && number <= 0x10ffff ? String.fromCodePoint(number) : "";
  });
}

// HTML etiketlerini atar, yalnızca düz metni bırakır.
export function plainText(value, limit = Infinity) {
  const clean = decode(decode(text(value)).replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
  if (clean.length <= limit) return clean;
  return `${clean.slice(0, limit).replace(/\s\S*$/, "")}…`;
}

// Yalnızca http/https adreslerini kabul eder.
function safeUrl(value) {
  try {
    const url = new URL(decode(text(value)).trim());
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function findImage(item) {
  const html = [item.description, item.content, item["content:encoded"]].map(text).join(" ");
  const candidates = [
    ...list(item["media:content"]).map((media) => media?.["@url"]),
    ...list(item["media:thumbnail"]).map((media) => media?.["@url"]),
    ...list(item.enclosure).map((media) => media?.["@url"]),
    ...list(item.image).map((image) => image?.url ?? image),
    decode(html).match(/<img[^>]+src=["']([^"']+)/i)?.[1],
  ];
  return candidates.map(safeUrl).find(Boolean)?.replace(/^http:/, "https:") ?? "";
}

// RSS ve Atom akışlarını sitenin kullandığı tek biçime çevirir.
export function parseFeed(xml, { source, category }) {
  const tree = parser.parse(xml);
  const items = [...list(tree.rss?.channel?.item), ...list(tree.feed?.entry)];
  return items.map((item) => {
    const links = list(item.link);
    const link = links.find((entry) => entry?.["@rel"] === "alternate") ?? links[0];
    const date = new Date(text(item.pubDate ?? item.published ?? item.updated));
    return {
      url: safeUrl(link?.["@href"] ?? link),
      title: plainText(item.title),
      summary: plainText(item.description ?? item.summary, 220),
      image: findImage(item),
      date: Number.isNaN(date.getTime()) ? "" : date.toISOString(),
      source,
      category,
    };
  }).filter((article) => article.url && article.title && article.date);
}
