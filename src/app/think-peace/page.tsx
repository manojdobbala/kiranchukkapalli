import type { Metadata } from "next";
import { Frame } from "@/components/Frame";
import { thinkPeacePrograms } from "@/lib/content";

export const metadata: Metadata = {
  title: "Think Peace",
  description: "Tribal and rural development with 230 villages, founded by Kiran Chukkapalli in Araku.",
};

export default function ThinkPeacePage() {
  return (
    <article className="band" style={{ paddingTop: 36 }}>
      <div className="wrap page-intro">
        <p className="kicker">Villages · Founder</p>
        <h1>Think Peace</h1>
        <p className="lede">
          Tribal and rural development, legal literacy, education, healthcare and equality, built with
          communities rather than for them. Founded in Araku, Andhra Pradesh.
        </p>
        <div className="acts">
          <a className="btn" href="https://www.thinkpeace.in/" target="_blank" rel="noopener noreferrer">
            Visit Think Peace
          </a>
          <a className="btn line" href="mailto:thinkpeaceorg@gmail.com">
            thinkpeaceorg@gmail.com
          </a>
        </div>
      </div>
      <div className="wrap grid-2" style={{ marginTop: 36 }}>
        <Frame
          src="/images/school.jpg"
          alt="Kiran Chukkapalli seated with students and teachers at a school in Kothavalasa, Araku valley"
          caption="A school in Araku valley."
          width={1280}
          height={720}
        />
        <Frame
          src="/images/town.jpg"
          alt="A town of coloured roofs set among tea slopes in Munnar"
          caption="Stand-in · a hill town, until a photograph from Araku or the villages. Photograph by muffinn."
          width={1024}
          height={683}
        />
      </div>
      <div className="wrap" style={{ marginTop: 48 }}>
        <div className="stats">
          <div>
            <b>2012</b>
            <span>Work begins in Gemelput, Odisha</span>
          </div>
          <div>
            <b>230</b>
            <span>Villages</span>
          </div>
          <div>
            <b>2015</b>
            <span>Clean Light Initiative</span>
          </div>
          <div>
            <b>1 million</b>
            <span>Lights, the campaign’s goal</span>
          </div>
        </div>
        <p className="prose">
          In 2009 he set out on a motorcycle to explore India, spending two years seeking deeper connections with
          tribal communities. In 2012 he began in Gemelput, a remote hamlet in Odisha with no roads, electricity,
          clean water, school or healthcare. After three years of building trust, volunteers joined him, and Think
          Peace was born. What began in one hamlet grew to serve 230 villages through initiatives in electricity,
          education, healthcare, sports and hygiene.
        </p>
        <h2>The programmes</h2>
        <ul className="programs">
          {thinkPeacePrograms.map((item) => (
            <li key={item.name}>
              <b>{item.name}</b>
              <span>{item.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
