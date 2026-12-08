import type { Metadata } from "next";
import { Frame } from "@/components/Frame";

export const metadata: Metadata = {
  title: "Yoga",
  description: "A Himalayan yoga practice that steadies Kiran Chukkapalli’s work across several countries.",
};

export default function YogaPage() {
  return (
    <article className="band" style={{ paddingTop: 36 }}>
      <div className="wrap page-intro">
        <p className="kicker">Practice · Himalayan tradition</p>
        <h1>Yoga</h1>
        <p className="lede">
          A trained Himalayan yogi, Kiran draws on the practice for steadiness in difficult places. His yoga
          network spans several countries. The same attention that sits with a village or a camp begins here.
        </p>
      </div>
      <div className="wrap grid-2" style={{ marginTop: 12 }}>
        <Frame
          src="/images/yoga.jpg"
          alt="Kiran Chukkapalli in an orange shirt, seated in a wide split on a rock above green hills"
          caption="Practice, above the hills."
          ratio="5 / 4"
          width={495}
          height={404}
        />
        <div>
          <h2>Teaching</h2>
          <p>
            Details of his teaching and classes are still to be added: where he teaches, who the practice is for,
            and how to join.
          </p>
          <ul className="plain">
            <li>
              <b>Tradition</b>
              <span>Himalayan</span>
            </li>
            <li>
              <b>Reach</b>
              <span>A network across several countries</span>
            </li>
            <li>
              <b>Classes</b>
              <span className="note">Schedule, cities and a way to write to be added.</span>
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}
