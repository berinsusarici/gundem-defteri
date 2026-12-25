import { useState } from "react";
import { formatTime } from "../lib/news.js";
import Artwork from "./Artwork.jsx";

export default function Story({ article, lead, read, saved, onRead, onToggleSave, children }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = article.image && !imageFailed;

  return (
    <article className={`story ${lead ? "lead" : ""} ${read ? "read" : ""}`}>
      <div className="story-image">
        {showImage ? (
          <img src={article.image} alt="" loading={lead ? "eager" : "lazy"} referrerPolicy="no-referrer" onError={() => setImageFailed(true)} />
        ) : (
          <Artwork category={article.category} />
        )}
      </div>
      <div className="story-body">
        <p className="story-meta">
          <span>{article.category}</span>
          <span>{article.source}</span>
          <time dateTime={article.date}>{formatTime(article.date)}</time>
          {read && <span>okundu</span>}
        </p>
        <h2>
          <a href={article.url} target="_blank" rel="noreferrer" onClick={() => onRead(article.url)}>
            {article.title}
          </a>
        </h2>
        {article.summary && <p className="story-summary">{article.summary}</p>}
        <button
          className={saved ? "save saved" : "save"}
          onClick={() => onToggleSave(article)}
          aria-label={`${saved ? "Defterden çıkar" : "Deftere kaydet"}: ${article.title}`}
        >
          {saved ? "Defterden çıkar" : "Deftere kaydet"}
        </button>
        {children}
      </div>
    </article>
  );
}
