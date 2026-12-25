import { useEffect, useMemo, useState } from "react";
import Story from "./components/Story.jsx";
import { CATEGORIES, loadNews, lower } from "./lib/news.js";
import { useStoredState } from "./lib/useStoredState.js";

const ALL = "Tümü";
const NOTEBOOK = "Defterim";
const PAGE_SIZE = 15;

export default function App() {
  const [articles, setArticles] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | live | archive | error
  const [tab, setTab] = useState(ALL);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);

  // Tarayıcıda kalıcı olan veriler
  const [saved, setSaved] = useStoredState("kaydedilenler", []); // haber + not
  const [readUrls, setReadUrls] = useStoredState("okunanlar", []);
  const [hiddenSources, setHiddenSources] = useStoredState("gizli-kaynaklar", []);

  async function refresh() {
    setStatus("loading");
    try {
      const result = await loadNews();
      setArticles(result.articles);
      setStatus(result.live ? "live" : "archive");
    } catch {
      setStatus("error");
    }
  }

  useEffect(() => { refresh(); }, []);

  const inNotebook = tab === NOTEBOOK;
  const savedUrls = useMemo(() => new Set(saved.map((article) => article.url)), [saved]);
  const readSet = useMemo(() => new Set(readUrls), [readUrls]);
  const sources = useMemo(() => [...new Set(articles.map((article) => article.source))].sort(), [articles]);

  const visible = useMemo(() => {
    const query = lower(search.trim());
    return (inNotebook ? saved : articles).filter((article) => {
      if (!inNotebook && hiddenSources.includes(article.source)) return false;
      if (!inNotebook && tab !== ALL && article.category !== tab) return false;
      return lower(`${article.title} ${article.summary} ${article.source} ${article.note ?? ""}`).includes(query);
    });
  }, [articles, saved, inNotebook, tab, search, hiddenSources]);

  function openTab(name) {
    setTab(name);
    setLimit(PAGE_SIZE);
  }

  function markRead(url) {
    // Liste sonsuza kadar büyümesin diye son 500 haber tutulur.
    setReadUrls((current) => [...current.filter((item) => item !== url), url].slice(-500));
  }

  function toggleSave(article) {
    const existing = saved.find((item) => item.url === article.url);
    if (existing?.note && !window.confirm("Bu haberdeki notun da silinecek. Defterden çıkarılsın mı?")) return;
    setSaved((current) => (
      existing ? current.filter((item) => item.url !== article.url) : [{ ...article, note: "" }, ...current]
    ));
  }

  function writeNote(url, note) {
    setSaved((current) => current.map((item) => (item.url === url ? { ...item, note } : item)));
  }

  function toggleSource(source) {
    setHiddenSources((current) => (
      current.includes(source) ? current.filter((item) => item !== source) : [...current, source]
    ));
  }

  const shown = visible.slice(0, limit);
  const waiting = !inNotebook && status === "loading" && !articles.length;

  return (
    <div className="site">
      <header className="masthead">
        <div className="wrap">
          <div className="masthead-top">
            <h1>Gündem Defteri</h1>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={inNotebook ? "Defterinde ara" : "Haberlerde ara"}
              aria-label={inNotebook ? "Defterinde ara" : "Haberlerde ara"}
            />
          </div>
          <nav aria-label="Kategoriler">
            {[ALL, ...CATEGORIES, NOTEBOOK].map((name) => (
              <button key={name} onClick={() => openTab(name)} aria-current={tab === name ? "page" : undefined}>
                {name}{name === NOTEBOOK && saved.length > 0 && ` (${saved.length})`}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="wrap">
        {!inNotebook && (
          <div className="toolbar">
            <p role="status">
              {status === "loading" && "Haberler yükleniyor…"}
              {status === "live" && "Haberler güncel."}
              {status === "archive" && "Canlı kaynaklara ulaşılamadı, arşivdeki haberleri görüyorsun."}
              {status === "error" && "Haberler yüklenemedi. Bağlantını kontrol edip yenile."}
            </p>
            <button className="refresh" onClick={refresh} disabled={status === "loading"}>Yenile</button>
            {sources.length > 0 && (
              <fieldset>
                <legend>Kaynaklar</legend>
                {sources.map((source) => (
                  <label key={source}>
                    <input type="checkbox" checked={!hiddenSources.includes(source)} onChange={() => toggleSource(source)} />
                    {source}
                  </label>
                ))}
              </fieldset>
            )}
          </div>
        )}

        <div className="stories">
          {shown.map((article, index) => (
            <Story
              key={article.url}
              article={article}
              lead={index === 0 && !inNotebook && !search.trim()}
              read={readSet.has(article.url)}
              saved={savedUrls.has(article.url)}
              onRead={markRead}
              onToggleSave={toggleSave}
            >
              {inNotebook && (
                <label className="note">
                  Notum
                  <textarea
                    rows="3"
                    maxLength={1000}
                    value={article.note ?? ""}
                    onChange={(event) => writeNote(article.url, event.target.value)}
                    placeholder="Bu haber hakkında ne düşünüyorsun?"
                  />
                </label>
              )}
            </Story>
          ))}
        </div>

        {visible.length > limit && (
          <button className="more" onClick={() => setLimit(limit + PAGE_SIZE)}>Daha fazla haber göster</button>
        )}

        {!waiting && !visible.length && status !== "error" && (
          <div className="empty">
            <h2>{inNotebook && !saved.length ? "Defterin boş" : "Haber bulunamadı"}</h2>
            <p>
              {inNotebook && !saved.length
                ? "Bir haberi deftere kaydedince burada görünür ve üzerine not yazabilirsin."
                : "Aramayı değiştir ya da başka bir kategori ve kaynak seç."}
            </p>
          </div>
        )}
      </main>

      <footer className="wrap">
        Haberlerin hakları kaynaklarına aittir. Başlığa tıklayınca haber kendi sitesinde açılır.
      </footer>
    </div>
  );
}
