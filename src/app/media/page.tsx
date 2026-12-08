import type { Metadata } from "next";
import { Reel } from "@/components/Reel";
import { press, quotes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Media",
  description: "Podcasts, YouTube interviews, and press about Kiran Chukkapalli.",
};

export default function MediaPage() {
  return (
    <article className="band" style={{ paddingTop: 36 }}>
      <div className="wrap page-intro">
        <p className="kicker">Talks and media</p>
        <h1>Where the work has been heard.</h1>
        <p className="lede">
          The longer public conversations: podcasts, television interviews, and short news reports. Each tile opens
          the video on YouTube.
        </p>
      </div>

      <div className="wrap" style={{ marginTop: 8 }}>
        <Reel />
        <p className="note" style={{ marginTop: 14 }}>
          Short clips are left out. One podcast is listed without its thumbnail.
        </p>
      </div>

      <div className="wrap" style={{ marginTop: 64 }}>
        <h2>In his words</h2>
        <div className="cards">
          {quotes.map((quote) => (
            <figure className="slot" key={quote.source}>
              <div className="pad">
                <blockquote>
                  <p style={{ fontFamily: "var(--serif)", fontSize: "1.7rem", lineHeight: 1.25 }}>{quote.text}</p>
                </blockquote>
                <figcaption className="note">{quote.source}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>

      <div className="wrap" style={{ marginTop: 64 }}>
        <h2>Press</h2>
        <ul className="press">
          {press.map((item) => (
            <li key={item.href}>
              <span className="when">{item.source}</span>
              <div>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.title}
                </a>
                <br />
                <small>{item.detail}</small>
              </div>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: 22 }}>
          Press and talks: <a href="mailto:bulletandmypeople@gmail.com">bulletandmypeople@gmail.com</a>
        </p>
      </div>
    </article>
  );
}
