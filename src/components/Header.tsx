"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/data/site";

const programLinks = [
  {
    href: "/about/program/classical-guitar-night",
    label: "Classical Guitar Night",
  },
  {
    href: "/about/program/rochester-guitar-salon",
    label: "Rochester Guitar Salon",
  },
  {
    href: "/about/program/concerts-and-master-classes",
    label: "Concerts and Master Classes",
  },
];

export default function Header({ logoUrl }: { logoUrl?: string | null }) {
  const pathname = usePathname();
  const [aboutOpen, setAboutOpen] = useState(false);
  const [programOpen, setProgramOpen] = useState(false);

  if (pathname?.startsWith("/studio")) {
    return null;
  }

  const closeMenus = () => {
    setAboutOpen(false);
    setProgramOpen(false);
  };

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label={`${site.name} home`}>
        {logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="brand-logo" src={logoUrl} alt={site.name} />
        ) : (
          <>
            <span className="brand-mark" aria-hidden="true">
              <span />
            </span>
            <span>
              <strong>Rochester</strong>
              <small>Classical Guitar Society</small>
            </span>
          </>
        )}
      </Link>

      <nav aria-label="Main navigation">
        <ul className="nav-list">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/events">Calendar</Link>
          </li>
          <li
            className="nav-item-has-submenu"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={closeMenus}
          >
            <button
              type="button"
              className="nav-submenu-toggle"
              aria-haspopup="true"
              aria-expanded={aboutOpen}
              onClick={() => setAboutOpen((open) => !open)}
            >
              About <span aria-hidden="true">▾</span>
            </button>
            {aboutOpen && (
              <ul className="nav-submenu">
                <li>
                  <Link
                    href="/about/our-story"
                    onClick={closeMenus}
                  >
                    Our Story
                  </Link>
                </li>
                <li
                  className="nav-item-has-submenu"
                  onMouseEnter={() => setProgramOpen(true)}
                  onMouseLeave={() => setProgramOpen(false)}
                >
                  <button
                    type="button"
                    className="nav-submenu-toggle"
                    aria-haspopup="true"
                    aria-expanded={programOpen}
                    onClick={() => setProgramOpen((open) => !open)}
                  >
                    Programs <span aria-hidden="true">◂</span>
                  </button>
                  {programOpen && (
                    <ul className="nav-submenu nav-submenu-flyout">
                      {programLinks.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={closeMenus}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              </ul>
            )}
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
