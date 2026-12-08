import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/Frame";
import { works } from "@/lib/content";

export const metadata: Metadata = {
  title: "Works",
  description: "Think Peace, the Refugee Aid Project, Stateless, a yoga practice, and a book.",
};

export default function WorksPage() {
  return (
    <article className="band" style={{ paddingTop: 36 }}>
      <div className="wrap page-intro center">
        <p className="kicker">The work</p>
        <h1>Several works, one attention.</h1>
        <p className="lede">
          Villages, camps, exhibitions, a practice, and a book. They are not one organisation wearing different
          names. Each has its own people, and all of them come from the same years of listening.
        </p>
      </div>
      <div className="wrap">
        <div className="doors">
          {works.map((work) => (
            <Link className="door" href={work.href} key={work.href}>
              <Frame
                src={work.src}
                alt={work.alt}
                caption={work.caption}
                width={work.width}
                height={work.height}
                position={work.position}
                ratio={"ratio" in work ? work.ratio : "4 / 3"}
              />
              <div className="body">
                <p className="kicker">{work.kicker}</p>
                <h2 style={{ fontSize: "2.2rem" }}>{work.title}</h2>
                <p>{work.text}</p>
                <p className="note">{work.place}</p>
                <span className="go">Enter</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
