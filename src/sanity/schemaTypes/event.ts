import { defineField, defineType } from "sanity";

const weekdayOptions = [
  { title: "Sunday", value: 0 },
  { title: "Monday", value: 1 },
  { title: "Tuesday", value: 2 },
  { title: "Wednesday", value: 3 },
  { title: "Thursday", value: 4 },
  { title: "Friday", value: 5 },
  { title: "Saturday", value: 6 },
];

export const eventType = defineType({
  name: "event",
  title: "Event",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "startsAt",
      title: "Starts at",
      type: "datetime",
      description:
        "For a recurring event, this is the first occurrence. Its time of day is used for every occurrence (America/New_York).",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "endsAt",
      title: "Ends at",
      type: "datetime",
    }),
    defineField({
      name: "venue",
      title: "Venue",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "ticketUrl",
      title: "Ticket / details URL",
      type: "url",
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "isRecurring",
      title: "Recurring event",
      type: "boolean",
      initialValue: false,
      description:
        "Turn on to repeat this event. Use Event exception documents to cancel or move a single occurrence.",
    }),
    defineField({
      name: "recurrence",
      title: "Recurrence",
      type: "object",
      hidden: ({ parent }) => !parent?.isRecurring,
      fields: [
        defineField({
          name: "frequency",
          title: "Repeats",
          type: "string",
          options: {
            list: [
              { title: "Daily", value: "daily" },
              { title: "Weekly", value: "weekly" },
              { title: "Monthly", value: "monthly" },
              { title: "Yearly", value: "yearly" },
            ],
            layout: "radio",
          },
          initialValue: "monthly",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "interval",
          title: "Every",
          type: "number",
          description:
            "Repeat every this many days / weeks / months / years. 1 means every time.",
          initialValue: 1,
          validation: (rule) => rule.required().integer().min(1),
        }),
        defineField({
          name: "weekdays",
          title: "On these weekdays",
          type: "array",
          of: [{ type: "number" }],
          options: { list: weekdayOptions },
          hidden: ({ parent }) => parent?.frequency !== "weekly",
          description:
            "Leave empty to use the weekday of the first occurrence.",
        }),
        defineField({
          name: "monthlyMode",
          title: "Monthly / yearly pattern",
          type: "string",
          options: {
            list: [
              {
                title: "Same day of the month as the first occurrence",
                value: "dayOfMonth",
              },
              {
                title: "Nth weekday of the month (e.g. first Sunday)",
                value: "nthWeekday",
              },
            ],
            layout: "radio",
          },
          initialValue: "dayOfMonth",
          hidden: ({ parent }) =>
            parent?.frequency !== "monthly" && parent?.frequency !== "yearly",
        }),
        defineField({
          name: "nth",
          title: "Which one",
          type: "number",
          options: {
            list: [
              { title: "First", value: 1 },
              { title: "Second", value: 2 },
              { title: "Third", value: 3 },
              { title: "Fourth", value: 4 },
              { title: "Last", value: -1 },
            ],
          },
          initialValue: 1,
          hidden: ({ parent }) =>
            (parent?.frequency !== "monthly" &&
              parent?.frequency !== "yearly") ||
            parent?.monthlyMode !== "nthWeekday",
        }),
        defineField({
          name: "weekday",
          title: "Weekday",
          type: "number",
          options: { list: weekdayOptions },
          initialValue: 0,
          hidden: ({ parent }) =>
            (parent?.frequency !== "monthly" &&
              parent?.frequency !== "yearly") ||
            parent?.monthlyMode !== "nthWeekday",
        }),
        defineField({
          name: "yearlyMonth",
          title: "Month",
          type: "number",
          options: {
            list: [
              { title: "January", value: 1 },
              { title: "February", value: 2 },
              { title: "March", value: 3 },
              { title: "April", value: 4 },
              { title: "May", value: 5 },
              { title: "June", value: 6 },
              { title: "July", value: 7 },
              { title: "August", value: 8 },
              { title: "September", value: 9 },
              { title: "October", value: 10 },
              { title: "November", value: 11 },
              { title: "December", value: 12 },
            ],
          },
          hidden: ({ parent }) => parent?.frequency !== "yearly",
          description:
            "Leave empty to use the month of the first occurrence.",
        }),
        defineField({
          name: "endsMode",
          title: "Ends",
          type: "string",
          options: {
            list: [
              { title: "Never", value: "never" },
              { title: "On a date", value: "onDate" },
              { title: "After a number of occurrences", value: "afterCount" },
            ],
            layout: "radio",
          },
          initialValue: "never",
        }),
        defineField({
          name: "endsOn",
          title: "Last occurrence on or before",
          type: "date",
          hidden: ({ parent }) => parent?.endsMode !== "onDate",
        }),
        defineField({
          name: "count",
          title: "Number of occurrences",
          type: "number",
          hidden: ({ parent }) => parent?.endsMode !== "afterCount",
          validation: (rule) => rule.integer().min(1),
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      startsAt: "startsAt",
      venue: "venue",
      isRecurring: "isRecurring",
      frequency: "recurrence.frequency",
    },
    prepare({ title, startsAt, venue, isRecurring, frequency }) {
      const date = startsAt
        ? new Intl.DateTimeFormat("en-US", {
            dateStyle: "medium",
            timeZone: "America/New_York",
          }).format(new Date(startsAt))
        : "No date";
      const repeat = isRecurring && frequency ? `Repeats ${frequency}` : date;
      return {
        title,
        subtitle: [repeat, venue].filter(Boolean).join(" · "),
      };
    },
  },
});
