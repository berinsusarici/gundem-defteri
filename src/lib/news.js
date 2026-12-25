export const CATEGORIES = ["Gündem", "Ekonomi", "Dünya", "Teknoloji", "Spor"];

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Hata kodu: ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error("Beklenmeyen veri");
  return data;
}

// Önce canlı haberleri dener; ulaşamazsa sitedeki arşivi gösterir.
export async function loadNews() {
  try {
    return { articles: await getJson("/api/haberler"), live: true };
  } catch {
    return { articles: await getJson("/arsiv.json"), live: false };
  }
}

export function formatTime(iso) {
  const date = new Date(iso);
  const minutes = Math.round((Date.now() - date) / 60000);
  if (minutes >= 0 && minutes < 1) return "şimdi";
  if (minutes >= 0 && minutes < 60) return `${minutes} dakika önce`;
  if (minutes >= 0 && minutes < 24 * 60) return `${Math.floor(minutes / 60)} saat önce`;
  return new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" }).format(date);
}

export const lower = (text) => text.toLocaleLowerCase("tr-TR");
