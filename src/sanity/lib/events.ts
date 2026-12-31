import { events as fallbackEvents, type SocietyEvent } from "@/data/site";
import { client } from "./client";
import {
  expandEvents,
  type EventException,
  type EventSeries,
  type Occurrence,
} from "./recurrence";

const eventsQuery = `{
  "series": *[_type == "event"] {
    _id,
    title,
    startsAt,
    venue,
    description,
    ticketUrl,
    isRecurring,
    recurrence
  },
  "exceptions": *[_type == "eventException"] {
    _id,
    "seriesId": series._ref,
    originalDate,
    action,
    newStartsAt,
    titleOverride,
    venueOverride,
    descriptionOverride,
    ticketUrlOverride
  }
}`;

type EventsResult = {
  series: EventSeries[];
  exceptions: EventException[];
};

function toSocietyEvent(occurrence: Occurrence): SocietyEvent {
  return {
    title: occurrence.title,
    dateLabel: new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "America/New_York",
    }).format(occurrence.startsAt),
    timeLabel: new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "America/New_York",
    }).format(occurrence.startsAt),
    venue: occurrence.venue,
    description: occurrence.description,
    ticketUrl: occurrence.ticketUrl,
  };
}

/**
 * Upcoming event occurrences from Sanity, expanding recurring series
 * over the next 12 months and applying cancel/reschedule exceptions.
 * Until a Sanity project is configured (or if Sanity can't be reached),
 * the placeholder events in `src/data/site.ts` are shown instead so the
 * site never breaks.
 */
export async function getUpcomingEvents(): Promise<SocietyEvent[]> {
  if (!client) {
    return fallbackEvents;
  }

  try {
    const { series, exceptions } = await client.fetch<EventsResult>(
      eventsQuery,
      {},
      {
        next: { tags: ["sanity", "event"] },
      },
    );
    const now = new Date();
    const windowEnd = new Date(now);
    windowEnd.setFullYear(windowEnd.getFullYear() + 1);
    return expandEvents(series, exceptions, now, windowEnd).map(
      toSocietyEvent,
    );
  } catch {
    return fallbackEvents;
  }
}
