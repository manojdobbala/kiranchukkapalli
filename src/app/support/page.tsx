import type { Metadata } from "next";
import { Social } from "@/components/Social";

export const metadata: Metadata = {
  title: "Support",
  description: "Write to Think Peace or the Refugee Aid Project, the organisations Kiran Chukkapalli founded.",
};

export default function SupportPage() {
  return (
    <article className="band night" style={{ paddingTop: 48 }}>
      <div className="wrap page-intro">
        <p className="kicker">Support</p>
        <h1>The villages and the camps are where this continues.</h1>
        <p className="lede">
          Think Peace and the Refugee Aid Project are the organisations he founded. Visit them, or write
          directly. There is no donation form on this site.
        </p>
      </div>
      <div className="wrap paths">
        <article className="path">
          <b>230</b>
          <h2>Think Peace</h2>
          <p>
            Tribal villages across Araku and beyond: healthcare, education, light, sport and power, held with the
            communities themselves.
          </p>
          <a className="mail" href="mailto:thinkpeaceorg@gmail.com">
            thinkpeaceorg@gmail.com
          </a>
          <div className="acts">
            <a className="btn cream" href="https://www.thinkpeace.in/" target="_blank" rel="noopener noreferrer">
              Visit Think Peace
            </a>
          </div>
        </article>
        <article className="path">
          <b>383K</b>
          <h2>Refugee Aid Project</h2>
          <p>
            Families rebuilding after displacement, across 92 locations. Dignity, freedom, equality and peace, in
            the camps and after them.
          </p>
          <a className="mail" href="mailto:info@refugeeaidproject.com">
            info@refugeeaidproject.com
          </a>
          <div className="acts">
            <a className="btn cream" href="https://refugeeaidproject.com" target="_blank" rel="noopener noreferrer">
              Visit Refugee Aid Project
            </a>
          </div>
        </article>
      </div>
      <div className="wrap" style={{ marginTop: 48 }}>
        <h2>Follow</h2>
        <Social label="Social, support" />
        <p className="note" style={{ color: "#e6d3bf" }}>
          Press: <a href="mailto:bulletandmypeople@gmail.com">bulletandmypeople@gmail.com</a>
        </p>
      </div>
    </article>
  );
}
