"use client";

import { useRef } from "react";
import { talks } from "@/lib/content";

export function Reel() {
  const scroller = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    const el = scroller.current;
    if (!el) return;
    const tile = el.querySelector<HTMLElement>("a");
    const amount = (tile?.offsetWidth ?? 280) + 16;
    el.scrollBy({ left: direction * amount * 2, behavior: "smooth" });
  }

  return (
    <div className="reel">
      <div className="reel-nav">
        <button type="button" onClick={() => move(-1)} aria-label="Previous conversations">
          ‹
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Next conversations">
          ›
        </button>
      </div>
      <div className="reel-track" ref={scroller} tabIndex={0} aria-label="Interviews and podcasts">
        {talks.map((talk) => (
          <a key={talk.href} className="tile" href={talk.href} target="_blank" rel="noopener noreferrer">
            <span className="tile-shot">
              {talk.thumb ? <img src={talk.thumb} alt="" /> : <span className="tile-fallback" />}
              <span className="tile-play" aria-hidden="true" />
            </span>
            <span className="tile-copy">
              <span className="kicker">
                {talk.kind} · {talk.length}
              </span>
              <strong>{talk.title}</strong>
              <em>{talk.channel}</em>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
