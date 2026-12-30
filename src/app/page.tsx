import Link from "next/link";
import EventCard from "@/components/EventCard";
import { programs, site } from "@/data/site";
import { getUpcomingEvents } from "@/sanity/lib/events";

export const revalidate = 60;

export default async function HomePage() {
  const events = (await getUpcomingEvents()).slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{site.city}</p>
          <h1>Music for six strings, shared in good company.</h1>
          <p className="lede">{site.description}</p>
          <div className="hero-actions">
            <Link className="button" href="/events">
              See upcoming events
            </Link>
            <Link className="button button-secondary" href="/about">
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

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">What we do</p>
          <h2>Play. Listen. Learn.</h2>
        </div>
        <div className="grid grid-three">
          {programs.map((program) => (
            <article className="card" key={program.title}>
              <h3>{program.title}</h3>
              <p>{program.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">Coming up</p>
            <h2>Events</h2>
          </div>
          <Link className="text-link" href="/events">
            View all events →
          </Link>
        </div>
        <div className="grid grid-three">
          {events.map((event) => (
            <EventCard event={event} key={event.title} />
          ))}
        </div>
      </section>

      <section className="callout">
        <h2>New to classical guitar?</h2>
        <p>
          You don&apos;t need to be an expert to join us. Bring your curiosity,
          hear beautiful playing up close, and meet the people keeping this
          music alive in Rochester.
        </p>
        <Link className="button" href="/contact">
          Get in touch
        </Link>
      </section>
    </>
  );
}
