import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <p className="footer-title">{site.name}</p>
        <p>{site.tagline}</p>
      </div>
      <div className="footer-links">
        <Link href="/events">Events</Link>
        <Link href="/about">About</Link>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
      <p className="copyright">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
