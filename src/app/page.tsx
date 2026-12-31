import Link from "next/link";
import { site } from "@/data/site";

export default function HomePage() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">{site.city}</p>
        <h1>Music for six strings, shared in good company.</h1>
        <p className="lede">{site.description}</p>
        <div className="hero-actions">
          <Link className="button" href="/events">
            See upcoming events
          </Link>
          <Link className="button button-secondary" href="/about/our-story">
            About the society
          </Link>
        </div>
      </div>

      <div className="soundhole" aria-hidden="true">
        <div className="strings">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}
