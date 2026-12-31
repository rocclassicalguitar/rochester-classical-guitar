import type { SocietyEvent } from "@/data/site";

export default function EventCard({ event }: { event: SocietyEvent }) {
  return (
    <article className="card event-card">
      <p className="eyebrow">
        {event.dateLabel} · {event.timeLabel}
      </p>
      <h3>{event.title}</h3>
      <p className="venue">{event.venue}</p>
      <p className="event-description">{event.description}</p>
      {event.ticketUrl ? (
        <a className="text-link" href={event.ticketUrl}>
          Tickets & details →
        </a>
      ) : null}
    </article>
  );
}
