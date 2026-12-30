import type { Metadata } from "next";
import EventCard from "@/components/EventCard";
import { events } from "@/data/site";

export const metadata: Metadata = { title: "Events" };

export default function EventsPage() {
  return (
    <section className="section page-section">
      <p className="eyebrow">Concerts & community</p>
      <h1>Events</h1>
      <p className="lede">
        Concerts, salons, masterclasses, and festival events. Replace the
        examples below with confirmed dates in{" "}
        <code>src/data/site.ts</code>.
      </p>
      <div className="grid grid-three">
        {events.map((event) => (
          <EventCard event={event} key={event.title} />
        ))}
      </div>
    </section>
  );
}
