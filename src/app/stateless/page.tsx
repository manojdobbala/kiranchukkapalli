import type { Metadata } from "next";
import { Frame } from "@/components/Frame";
import { artworks, cities } from "@/lib/content";

export const metadata: Metadata = {
  title: "Stateless",
  description: "Photography, textiles and objects that give people from the past a place in contemporary life.",
};

export default function StatelessPage() {
  return (
    <article className="band" style={{ paddingTop: 36 }}>
      <div className="wrap page-intro">
        <p className="kicker">Art · Founder</p>
        <h1>Art as testimony.</h1>
        <p className="lede">
          Kiran’s exhibitions bring the camps to people who will never visit them. Black-and-white photographs,
          long visual panels and textiles tell the stories of families who escaped persecution and are rebuilding
          their lives in India. Stateless is the art practice and brand that holds this work.
        </p>
        <p className="note">A website for Stateless is still to be added.</p>
      </div>
      <div className="wrap cards" style={{ marginTop: 12 }}>
        {artworks.map((work) => (
          <article className="slot" key={work.title}>
            <Frame
              src={work.src}
              alt={work.alt}
              caption={work.caption}
              ratio="4 / 5"
              width={work.width}
              height={work.height}
              position={work.position}
            />
            <div className="pad">
              <h2 style={{ fontSize: "2rem" }}>{work.title}</h2>
              <p>{work.text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="wrap" style={{ marginTop: 36 }}>
        <h2>Where it has been shown</h2>
        <ul className="cities">
          {cities.map((city) => (
            <li key={city}>{city}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
