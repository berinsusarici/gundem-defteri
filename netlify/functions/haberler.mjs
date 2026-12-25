import { getNews } from "../../server/news.js";

// Tarayıcı, haber sitelerinin akışını doğrudan okuyamaz (CORS).
// Bu fonksiyon akışları sunucu tarafında okuyup siteye JSON olarak verir.
export default async () => {
  try {
    return Response.json(await getNews(), {
      headers: {
        "Cache-Control": "public, max-age=60",
        "Netlify-CDN-Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 502 });
  }
};

export const config = { path: "/api/haberler" };
