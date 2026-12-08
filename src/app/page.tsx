import Image from "next/image";
import Link from "next/link";
import { Frame } from "@/components/Frame";
import { Reel } from "@/components/Reel";
import { ahead, scale, works } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="opening">
        <div>
          <p className="kicker">Artist and humanitarian</p>
          <h1>Kiran Chukkapalli</h1>
          <p className="deck">
            A life spent listening to people the world forgets. He founded Think Peace and the Refugee Aid
            Project, and he is the creative force behind Stateless.
          </p>
          <div className="acts">
            <Link className="btn" href="/works">
              His works
            </Link>
            <Link className="btn line" href="/support">
              Support
            </Link>
          </div>
        </div>
        <figure className="portrait">
          <Image
            src="/images/portrait.jpg"
            alt="Kiran Chukkapalli seated in meditation, eyes closed, in saffron cloth and a yellow shawl"
            width={864}
            height={1152}
            priority
          />
          <figcaption>Himalayan practice. The work begins from this stillness.</figcaption>
        </figure>
      </section>

      <section className="band">
        <div className="wrap center">
          <p className="kicker">The work</p>
          <h2>Several works, one attention.</h2>
          <p className="lede">
            The villages, the camps, the exhibitions, a yoga practice, and a book. Each is its own work. All of
            them come from the same years of listening.
          </p>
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
                  <h3>{work.title}</h3>
                  <p>{work.text}</p>
                  <span className="go">Enter</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="scale" aria-label="The scale of the work">
        {scale.map((item) => (
          <div key={item.value}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="quote" aria-label="In his words">
        <p>“We call it the silent refugee crisis.”</p>
        <cite>On Capitol Hill, January 2026</cite>
      </section>

      <section className="band">
        <div className="wrap split">
          <Frame
            src="/images/rider.jpg"
            alt="Kiran Chukkapalli in riding gear beside his red Royal Enfield at Kanyakumari, the Thiruvalluvar statue behind him"
            caption="Kanyakumari, where the ride began."
            ratio="4 / 5"
            width={543}
            height={800}
            position="center 18%"
          />
          <div>
            <p className="kicker">The story</p>
            <h2>From an Andhra dinner table to the camps.</h2>
            <p className="lede">
              Kiran grew up in Andhra Pradesh in a family that talked about politics, business and people at the
              dinner table. Yoga led him to tribal hamlets without roads or light, and then to refugee camps
              along India’s borders.
            </p>
            <Link className="more" href="/story">
              Read the story
            </Link>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kicker">Now and next</p>
          <h2>What is ahead.</h2>
          <ol className="timeline">
            {ahead.map((item) => (
              <li key={item.title}>
                <time>{item.when}</time>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kicker">In conversation</p>
          <h2>Where the work has been heard.</h2>
          <Reel />
          <p style={{ marginTop: 22 }}>
            <Link className="more" href="/media">
              All talks, podcasts and press
            </Link>
          </p>
        </div>
      </section>

      <section className="band night">
        <div className="wrap">
          <p className="kicker">Support</p>
          <h2>The villages and the camps are where this continues.</h2>
          <p className="lede">Think Peace and the Refugee Aid Project are the organisations he founded.</p>
          <div className="paths">
            <article className="path">
              <b>230</b>
              <h3>Think Peace</h3>
              <p>Healthcare, education, light, sport and power, held with the communities themselves.</p>
              <a className="mail" href="mailto:thinkpeaceorg@gmail.com">
                thinkpeaceorg@gmail.com
              </a>
            </article>
            <article className="path">
              <b>383K</b>
              <h3>Refugee Aid Project</h3>
              <p>Families rebuilding after displacement, across 92 locations.</p>
              <a className="mail" href="mailto:info@refugeeaidproject.com">
                info@refugeeaidproject.com
              </a>
            </article>
          </div>
          <div className="acts">
            <Link className="btn" href="/support">
              How to support
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
