import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/Frame";
import { chapters } from "@/lib/content";

export const metadata: Metadata = {
  title: "Story",
  description: "From an Andhra dinner table to the camps: the road that shaped Kiran Chukkapalli’s work.",
};

export default function StoryPage() {
  return (
    <article className="band" style={{ paddingTop: 36 }}>
      <div className="wrap page-intro">
        <p className="kicker">The story</p>
        <h1>From an Andhra dinner table to the camps.</h1>
        <p className="lede">
          Kiran grew up in Andhra Pradesh in a family that talked about politics, business and people at the
          dinner table. He spent his early life looking for alternatives to that world, and found his place
          through yoga. That path led him to tribal hamlets without roads or light, and to refugee camps along
          India’s borders.
        </p>
      </div>
      <div className="wrap" style={{ marginTop: 28 }}>
        <Frame
          src="/images/river.jpg"
          alt="A still turquoise river between forested hills in Meghalaya"
          caption="Meghalaya, on the journey."
          ratio="16 / 9"
          width={700}
          height={476}
        />
      </div>
      <div className="wrap">
        <ol className="chapters">
          {chapters.map((chapter) => (
            <li key={chapter.n}>
              <div>
                <span className="idx">{chapter.n}</span>
                <h2 style={{ fontSize: "2rem" }}>{chapter.title}</h2>
                <small>{chapter.when}</small>
              </div>
              <p>{chapter.text}</p>
            </li>
          ))}
        </ol>
        <div className="acts">
          <Link className="btn" href="/works">
            The works
          </Link>
          <Link className="btn line" href="/book">
            The book
          </Link>
        </div>
      </div>
    </article>
  );
}
