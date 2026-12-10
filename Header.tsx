"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/data/site";
import { logo } from "@/data/images";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Giants Cup Wilderness Reserve, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo.src} width={logo.w} height={logo.h} alt="Giants Cup Wilderness Reserve" />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-toggle-bars" aria-hidden="true" />
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>

        <nav id="site-nav" className="site-nav" data-open={open} aria-label="Main">
          <ul>
            {NAV.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link href={item.href} aria-current={active ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a className="btn btn-primary nav-book" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
            Book a night
          </a>
        </nav>
      </div>
    </header>
  );
}
