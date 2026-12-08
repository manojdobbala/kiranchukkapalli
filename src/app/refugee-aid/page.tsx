import type { Metadata } from "next";
import { Frame } from "@/components/Frame";
import { refugeePrograms, refugeeStats } from "@/lib/content";

export const metadata: Metadata = {
  title: "Refugee Aid Project",
  description: "Dignity, freedom, equality and peace for displaced communities across 92 locations.",
};

export default function RefugeeAidPage() {
  return (
    <article className="band" style={{ paddingTop: 36 }}>
      <div className="wrap page-intro">
        <p className="kicker">Camps · Founder</p>
        <h1>Refugee Aid Project</h1>
        <p className="lede">
          Amplifying the voices of what Kiran calls India’s silent refugee crisis, and supporting families in the
          camps to rebuild their lives.
        </p>
        <div className="acts">
          <a className="btn" href="https://refugeeaidproject.com" target="_blank" rel="noopener noreferrer">
            Visit Refugee Aid Project
          </a>
          <a className="btn line" href="mailto:info@refugeeaidproject.com">
            info@refugeeaidproject.com
          </a>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: 28 }}>
        <div className="stats">
          {refugeeStats.map((item) => (
            <div key={item.label}>
              <b>{item.value}</b>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="wrap grid-2">
        <Frame
          src="/images/camp.jpg"
          alt="Kiran Chukkapalli standing with a group of families outside a shelter"
          caption="With families. Photograph published by Telangana Today."
          ratio="16 / 9"
          width={680}
          height={370}
        />
        <div className="prose">
          <p>
            After three years of research among refugees in Delhi and West Bengal, he left Kanyakumari alone on a
            Bullet in November 2020. Over 100 days and more than 13,000 km he crossed 18 states and stayed in
            temples, ashrams and refugee camps, living with Hindu, Sikh and Buddhist families who had fled
            Pakistan, Bangladesh, Sri Lanka and elsewhere.
          </p>
          <p>
            The ride became the foundation of the Refugee Aid Project. In Jaisalmer, when refugee homes were
            bulldozed, he stood alongside the families to rebuild their lives and homes.
          </p>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: 48 }}>
        <h2>The programmes</h2>
        <ul className="plain">
          {refugeePrograms.map((name) => (
            <li key={name}>
              <b>{name}</b>
              <span className="note">Photograph and a short account to be added.</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
