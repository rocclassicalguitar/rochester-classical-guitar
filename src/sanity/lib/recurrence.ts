export type Recurrence = {
  frequency: "daily" | "weekly" | "monthly" | "yearly";
  interval?: number;
  weekdays?: number[]; // weekly: 0 = Sunday … 6 = Saturday
  monthlyMode?: "dayOfMonth" | "nthWeekday";
  nth?: number; // 1–4, or -1 for last
  weekday?: number; // for nthWeekday
  yearlyMonth?: number; // 1–12
  endsMode?: "never" | "onDate" | "afterCount";
  endsOn?: string; // YYYY-MM-DD
  count?: number;
};

export type EventSeries = {
  _id: string;
  title: string;
  startsAt: string;
  venue: string;
  description?: string;
  ticketUrl?: string;
  isRecurring?: boolean;
  recurrence?: Recurrence;
};

export type EventException = {
  _id: string;
  seriesId: string;
  originalDate: string; // YYYY-MM-DD, in the event timezone
  action: "cancel" | "reschedule";
  newStartsAt?: string;
  titleOverride?: string;
  venueOverride?: string;
  descriptionOverride?: string;
  ticketUrlOverride?: string;
};

export type Occurrence = {
  seriesId: string;
  title: string;
  startsAt: Date;
  venue: string;
  description: string;
  ticketUrl?: string;
  originalDate: string;
  isException: boolean;
};

export const EVENT_TIME_ZONE = "America/New_York";

type LocalParts = {
  year: number;
  month: number; // 1–12
  day: number;
  hour: number;
  minute: number;
};

function localParts(date: Date, timeZone: string): LocalParts {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour") % 24,
    minute: get("minute"),
  };
}

/** Convert a wall-clock time in `timeZone` to a UTC instant. */
function zonedTimeToUtc(parts: LocalParts, timeZone: string): Date {
  let utc = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
  );
  for (let i = 0; i < 3; i++) {
    const seen = localParts(new Date(utc), timeZone);
    const seenAsUtc = Date.UTC(
      seen.year,
      seen.month - 1,
      seen.day,
      seen.hour,
      seen.minute,
    );
    const wantedAsUtc = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
    );
    const diff = wantedAsUtc - seenAsUtc;
    if (diff === 0) break;
    utc += diff;
  }
  return new Date(utc);
}

function dateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function weekdayOf(year: number, month: number, day: number): number {
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

/** Day of month for the nth (or last, nth = -1) weekday, or null if none. */
function nthWeekdayDay(
  year: number,
  month: number,
  nth: number,
  weekday: number,
): number | null {
  if (nth === -1) {
    const last = daysInMonth(year, month);
    const offset = (weekdayOf(year, month, last) - weekday + 7) % 7;
    return last - offset;
  }
  const firstWeekday = weekdayOf(year, month, 1);
  const day = 1 + ((weekday - firstWeekday + 7) % 7) + (nth - 1) * 7;
  return day <= daysInMonth(year, month) ? day : null;
}

type LocalDate = { year: number; month: number; day: number };

function addDays(date: LocalDate, days: number): LocalDate {
  const next = new Date(Date.UTC(date.year, date.month - 1, date.day + days));
  return {
    year: next.getUTCFullYear(),
    month: next.getUTCMonth() + 1,
    day: next.getUTCDate(),
  };
}

function compareDates(a: LocalDate, b: LocalDate): number {
  return (
    a.year - b.year || a.month - b.month || a.day - b.day
  );
}

/**
 * Generate the local occurrence dates for a series, from its first
 * occurrence until `windowEnd` (inclusive), honoring interval and end rules.
 */
function occurrenceDates(
  first: LocalParts,
  recurrence: Recurrence,
  windowEnd: LocalDate,
): LocalDate[] {
  const interval = Math.max(1, recurrence.interval ?? 1);
  const dates: LocalDate[] = [];
  const firstDate: LocalDate = {
    year: first.year,
    month: first.month,
    day: first.day,
  };
  const maxOccurrences =
    recurrence.endsMode === "afterCount" && recurrence.count
      ? recurrence.count
      : 5000;

  const push = (date: LocalDate): boolean => {
    if (compareDates(date, firstDate) < 0) return true;
    if (
      recurrence.endsMode === "onDate" &&
      recurrence.endsOn &&
      dateKey(date.year, date.month, date.day) > recurrence.endsOn
    ) {
      return false;
    }
    if (compareDates(date, windowEnd) > 0) return false;
    dates.push(date);
    return dates.length < maxOccurrences;
  };

  if (recurrence.frequency === "daily") {
    let date = firstDate;
    while (compareDates(date, windowEnd) <= 0) {
      if (!push(date)) break;
      date = addDays(date, interval);
    }
  } else if (recurrence.frequency === "weekly") {
    const weekdays = (
      recurrence.weekdays?.length
        ? recurrence.weekdays
        : [weekdayOf(first.year, first.month, first.day)]
    )
      .slice()
      .sort((a, b) => a - b);
    // Sunday of the week containing the first occurrence.
    let weekStart = addDays(
      firstDate,
      -weekdayOf(first.year, first.month, first.day),
    );
    let done = false;
    while (!done && compareDates(weekStart, windowEnd) <= 0) {
      for (const weekday of weekdays) {
        if (!push(addDays(weekStart, weekday))) {
          done = true;
          break;
        }
      }
      weekStart = addDays(weekStart, 7 * interval);
    }
  } else {
    // monthly and yearly share the day-selection logic
    const monthStep = recurrence.frequency === "yearly" ? 12 * interval : interval;
    let year = first.year;
    let month =
      recurrence.frequency === "yearly"
        ? recurrence.yearlyMonth ?? first.month
        : first.month;
    if (
      recurrence.frequency === "yearly" &&
      month < first.month
    ) {
      // First occurrence is in a later month than the yearly month;
      // the series effectively starts the following year unless the
      // chosen month matches. Keep the first occurrence itself by
      // starting from its own month/year in that case.
      month = first.month;
    }
    let done = false;
    while (!done) {
      const current: LocalDate = { year, month, day: 1 };
      if (compareDates(current, windowEnd) > 0 && month !== windowEnd.month) {
        // Still need to check the windowEnd month itself.
        if (
          year > windowEnd.year ||
          (year === windowEnd.year && month > windowEnd.month)
        ) {
          break;
        }
      }
      let day: number | null;
      if (recurrence.monthlyMode === "nthWeekday") {
        day = nthWeekdayDay(
          year,
          month,
          recurrence.nth ?? 1,
          recurrence.weekday ?? weekdayOf(first.year, first.month, first.day),
        );
      } else {
        day = Math.min(first.day, daysInMonth(year, month));
      }
      if (day !== null) {
        if (!push({ year, month, day })) done = true;
      }
      const nextMonthIndex = year * 12 + (month - 1) + monthStep;
      year = Math.floor(nextMonthIndex / 12);
      month = (nextMonthIndex % 12) + 1;
      if (year > windowEnd.year + 1) break;
    }
  }

  return dates;
}

/**
 * Expand event series (and one-off events) into concrete occurrences in
 * [windowStart, windowEnd], applying cancel/reschedule exceptions.
 */
export function expandEvents(
  seriesList: EventSeries[],
  exceptions: EventException[],
  windowStart: Date,
  windowEnd: Date,
  timeZone: string = EVENT_TIME_ZONE,
): Occurrence[] {
  const exceptionByKey = new Map<string, EventException>();
  for (const exception of exceptions) {
    exceptionByKey.set(
      `${exception.seriesId}|${exception.originalDate}`,
      exception,
    );
  }

  const windowEndParts = localParts(windowEnd, timeZone);
  const occurrences: Occurrence[] = [];
  const handledExceptions = new Set<string>();

  for (const series of seriesList) {
    const first = localParts(new Date(series.startsAt), timeZone);

    if (!series.isRecurring || !series.recurrence) {
      const startsAt = new Date(series.startsAt);
      if (startsAt >= windowStart && startsAt <= windowEnd) {
        occurrences.push({
          seriesId: series._id,
          title: series.title,
          startsAt,
          venue: series.venue,
          description: series.description ?? "",
          ticketUrl: series.ticketUrl,
          originalDate: dateKey(first.year, first.month, first.day),
          isException: false,
        });
      }
      continue;
    }

    const dates = occurrenceDates(first, series.recurrence, {
      year: windowEndParts.year,
      month: windowEndParts.month,
      day: windowEndParts.day,
    });

    for (const date of dates) {
      const originalDate = dateKey(date.year, date.month, date.day);
      const key = `${series._id}|${originalDate}`;
      const exception = exceptionByKey.get(key);

      if (exception) {
        handledExceptions.add(key);
        if (exception.action === "cancel") continue;
        if (exception.action === "reschedule" && exception.newStartsAt) {
          const startsAt = new Date(exception.newStartsAt);
          if (startsAt >= windowStart && startsAt <= windowEnd) {
            occurrences.push({
              seriesId: series._id,
              title: exception.titleOverride || series.title,
              startsAt,
              venue: exception.venueOverride || series.venue,
              description:
                exception.descriptionOverride ?? series.description ?? "",
              ticketUrl: exception.ticketUrlOverride || series.ticketUrl,
              originalDate,
              isException: true,
            });
          }
          continue;
        }
      }

      const startsAt = zonedTimeToUtc(
        { ...date, hour: first.hour, minute: first.minute },
        timeZone,
      );
      if (startsAt >= windowStart && startsAt <= windowEnd) {
        occurrences.push({
          seriesId: series._id,
          title: series.title,
          startsAt,
          venue: series.venue,
          description: series.description ?? "",
          ticketUrl: series.ticketUrl,
          originalDate,
          isException: false,
        });
      }
    }
  }

  // Rescheduled occurrences whose original date fell outside the
  // generated window but whose new date falls inside it.
  const seriesById = new Map(seriesList.map((series) => [series._id, series]));
  for (const exception of exceptions) {
    const key = `${exception.seriesId}|${exception.originalDate}`;
    if (handledExceptions.has(key)) continue;
    if (exception.action !== "reschedule" || !exception.newStartsAt) continue;
    const series = seriesById.get(exception.seriesId);
    if (!series) continue;
    const startsAt = new Date(exception.newStartsAt);
    if (startsAt >= windowStart && startsAt <= windowEnd) {
      occurrences.push({
        seriesId: series._id,
        title: exception.titleOverride || series.title,
        startsAt,
        venue: exception.venueOverride || series.venue,
        description: exception.descriptionOverride ?? series.description ?? "",
        ticketUrl: exception.ticketUrlOverride || series.ticketUrl,
        originalDate: exception.originalDate,
        isException: true,
      });
    }
  }

  return occurrences.sort(
    (a, b) => a.startsAt.getTime() - b.startsAt.getTime(),
  );
}
