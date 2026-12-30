import Link from "next/link";
import { site } from "@/data/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Calendar" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label={`${site.name} home`}>
        <span className="brand-mark" aria-hidden="true">
          <span />
        </span>
        <span>
          <strong>Rochester</strong>
          <small>Classical Guitar Society</small>
        </span>
      </Link>

      <nav aria-label="Main navigation">
        <ul className="nav-list">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <Link className="button button-small" href="/contact">
        Join us
      </Link>
    </header>
  );
}
