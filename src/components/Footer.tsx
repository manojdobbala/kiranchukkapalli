import Link from "next/link";
import { Social } from "./Social";

export function Footer() {
  return (
    <footer className="site-footer night">
      <div className="wrap">
        <p className="kicker">Connect</p>
        <h2>Write, follow, or invite him.</h2>
        <Social label="Social, footer" />
        <div className="foot-grid">
          <div>
            <h3>Follow</h3>
            <ul>
              <li>
                <a href="https://x.com/chukkapalli17" target="_blank" rel="noopener noreferrer">
                  X · @chukkapalli17
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/chukkapalli17/" target="_blank" rel="noopener noreferrer">
                  Instagram · @chukkapalli17
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/chukkapalli17/" target="_blank" rel="noopener noreferrer">
                  Facebook · chukkapalli17
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/kiran-chukkapalli-58852822a"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://youtu.be/RRz_2ZkWfDs" target="_blank" rel="noopener noreferrer">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3>The work</h3>
            <ul>
              <li>
                <Link href="/think-peace">Think Peace</Link>
              </li>
              <li>
                <Link href="/refugee-aid">Refugee Aid Project</Link>
              </li>
              <li>
                <Link href="/stateless">Stateless</Link>
              </li>
              <li>
                <Link href="/yoga">Yoga</Link>
              </li>
              <li>
                <Link href="/book">The book</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Visit</h3>
            <ul>
              <li>
                <a href="https://www.thinkpeace.in/" target="_blank" rel="noopener noreferrer">
                  thinkpeace.in
                </a>
              </li>
              <li>
                <a href="mailto:thinkpeaceorg@gmail.com">thinkpeaceorg@gmail.com</a>
              </li>
              <li>
                <a href="https://refugeeaidproject.com" target="_blank" rel="noopener noreferrer">
                  refugeeaidproject.com
                </a>
              </li>
              <li>
                <a href="mailto:info@refugeeaidproject.com">info@refugeeaidproject.com</a>
              </li>
              <li>Stateless website to be added</li>
            </ul>
          </div>
          <div>
            <h3>Press</h3>
            <ul>
              <li>
                <Link href="/media">Talks, podcasts and press</Link>
              </li>
              <li>
                <a href="mailto:bulletandmypeople@gmail.com">bulletandmypeople@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="colophon">
          <strong>Kiran Chukkapalli</strong> · Think Peace · Refugee Aid Project · Stateless
          <br />
          Last updated December 2026
        </p>
      </div>
    </footer>
  );
}
