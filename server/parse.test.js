import assert from "node:assert/strict";
import { test } from "node:test";
import { parseFeed, plainText } from "./parse.js";

const feed = { source: "Deneme", category: "Ekonomi" };

test("RSS haberini okur, HTML'i temizler ve görseli bulur", () => {
  const [article] = parseFeed(`<rss version="2.0" xmlns:media="m"><channel><item>
    <title>Örnek &amp; başlık</title><link>https://ornek.test/1</link>
    <pubDate>Fri, 25 Dec 2026 21:23:00 +0300</pubDate>
    <description><![CDATA[<img src="https://ornek.test/a.jpg"/>Kısa&nbsp;özet&#39;i]]></description>
    <media:content url="https://ornek.test/b.jpg"/></item></channel></rss>`, feed);
  assert.deepEqual(article, {
    url: "https://ornek.test/1", title: "Örnek & başlık", summary: "Kısa özet'i",
    image: "https://ornek.test/b.jpg", date: "2026-12-25T18:23:00.000Z", ...feed,
  });
});

test("Atom haberini okur", () => {
  const [article] = parseFeed(`<feed xmlns="http://www.w3.org/2005/Atom"><entry>
    <title type="text">Atom</title><link rel="alternate" href="https://ornek.test/2"/>
    <published>2026-12-25T16:09:58+03:00</published><summary type="text">Özet</summary>
    <content type="html">&lt;img src="https://ornek.test/c.jpg"&gt;</content></entry></feed>`, feed);
  assert.equal(article.url, "https://ornek.test/2");
  assert.equal(article.summary, "Özet");
  assert.equal(article.image, "https://ornek.test/c.jpg");
});

test("güvensiz bağlantıyı ve tarihsiz haberi atar", () => {
  const xml = `<rss><channel>
    <item><title>a</title><link>javascript:alert(1)</link><pubDate>Fri, 25 Dec 2026 21:23:00 +0300</pubDate></item>
    <item><title>b</title><link>https://ornek.test/3</link></item></channel></rss>`;
  assert.equal(parseFeed(xml, feed).length, 0);
});

test("uzun metni kelime ortasından bölmez", () => {
  assert.equal(plainText("bir iki üçüncü", 10), "bir iki…");
});

test("yalnızca küçük görseli olan haberin görselini bulur", () => {
  const [article] = parseFeed(`<rss xmlns:media="m"><channel><item>
    <title>a</title><link>https://ornek.test/4</link><pubDate>Fri, 25 Dec 2026 21:23:00 +0300</pubDate>
    <media:thumbnail url="https://ornek.test/k.jpg"/></item></channel></rss>`, feed);
  assert.equal(article.image, "https://ornek.test/k.jpg");
});
