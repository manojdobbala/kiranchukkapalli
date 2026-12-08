import type { Metadata } from "next";
import Image from "next/image";
import { Frame } from "@/components/Frame";
import { book } from "@/lib/content";

export const metadata: Metadata = {
  title: book.title,
  description: "Bullet and My People: The Last Chance, published by BluOne Ink on 18 December 2026.",
};

export default function BookPage() {
  return (
    <article>
      <div className="book">
        <figure className="jacket cover">
          <Image
            src="/images/cover.jpg"
            alt="Cover of Bullet and My People: The Last Chance by Kiran Chukkapalli"
            width={558}
            height={900}
            priority
          />
        </figure>
        <div className="book-body">
          <Frame
            src="/images/book.jpg"
            alt="The book Bullet and My People standing at an angle, red spine and cover visible"
            caption="The book."
            ratio="5 / 4"
            width={900}
            height={720}
          />
          <p className="lede" style={{ marginTop: 22 }}>
            {book.synopsis}
          </p>
          <ul className="themes">
            {book.themes.map((theme) => (
              <li key={theme}>{theme}</li>
            ))}
          </ul>
          <dl className="specs">
            {book.specs.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="acts">
            <a className="btn" href={book.href} target="_blank" rel="noopener noreferrer">
              Find it at BluOne Ink
            </a>
            <a className="btn line" href={book.site} target="_blank" rel="noopener noreferrer">
              The journey
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
