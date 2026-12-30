import type { Metadata } from "next";
import EventCard from "@/components/EventCard";
import { getUpcomingEvents } from "@/sanity/lib/events";

export const metadata: Metadata = { title: "Calendar" };
export const revalidate = 60;

export default async function EventsPage() {
  const events = await getUpcomingEvents();

  return (
    <section className="section page-section">
      <p className="eyebrow">Concerts & community</p>
      <h1>Calendar</h1>
      <p className="lede">
        Concerts, salons, masterclasses, and festival events.
      </p>
      {events.length > 0 ? (
        <div className="grid grid-three">
          {events.map((event) => (
            <EventCard
              event={event}
              key={`${event.title}-${event.dateLabel}`}
            />
          ))}
        </div>
      ) : (
        <p>No upcoming events are scheduled yet. Please check back soon.</p>
      )}
    </section>
  );
}
