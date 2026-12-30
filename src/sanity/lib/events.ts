import { events as fallbackEvents, type SocietyEvent } from "@/data/site";
import { client } from "./client";

type SanityEvent = {
  title: string;
  startsAt: string;
  venue: string;
  description?: string;
  ticketUrl?: string;
};

const upcomingEventsQuery = `*[_type == "event" && startsAt >= now()] | order(startsAt asc) {
  title,
  startsAt,
  venue,
  description,
  ticketUrl
}`;

function toSocietyEvent(event: SanityEvent): SocietyEvent {
  const startsAt = new Date(event.startsAt);
  return {
    title: event.title,
    dateLabel: new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "America/New_York",
    }).format(startsAt),
    timeLabel: new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "America/New_York",
    }).format(startsAt),
    venue: event.venue,
    description: event.description ?? "",
    ticketUrl: event.ticketUrl,
  };
}

/**
 * Upcoming events from Sanity. Until a Sanity project is configured
 * (or if Sanity can't be reached), the placeholder events in
 * `src/data/site.ts` are shown instead so the site never breaks.
 */
export async function getUpcomingEvents(): Promise<SocietyEvent[]> {
  if (!client) {
    return fallbackEvents;
  }

  try {
    const events = await client.fetch<SanityEvent[]>(upcomingEventsQuery, {}, {
      next: { tags: ["sanity", "event"] },
    });
    return events.map(toSocietyEvent);
  } catch {
    return fallbackEvents;
  }
}
