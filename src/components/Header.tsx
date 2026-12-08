"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { Social } from "./Social";

const workPaths = ["/works", "/think-peace", "/refugee-aid", "/stateless", "/yoga"];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  return (
    <header className={open ? "bar nav-open" : "bar"}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Link className="logo" href="/">
        <span className="logo-full">Kiran Chukkapalli</span>
        <span className="logo-short">Kiran</span>
      </Link>
      <nav className="nav" aria-label="Primary">
        {nav.map((item) => {
          const current =
            item.href === "/works" ? workPaths.some((href) => path.startsWith(href)) : path === item.href;
          return (
            <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined}>
              {item.label}
            </Link>
          );
        })}
        <Link className="btn only-menu" href="/support">
          Support
        </Link>
      </nav>
      <div className="bar-end">
        <Social />
        <Link className="btn desk" href="/support">
          Support
        </Link>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-label={open ? "Close the menu" : "Open the menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
        </button>
      </div>
    </header>
  );
}
