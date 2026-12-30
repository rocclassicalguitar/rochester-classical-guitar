import { defineField, defineType } from "sanity";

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
  ],
  preview: {
    select: {
      title: "title",
      startsAt: "startsAt",
      venue: "venue",
    },
    prepare({ title, startsAt, venue }) {
      const date = startsAt
        ? new Intl.DateTimeFormat("en-US", {
            dateStyle: "medium",
            timeZone: "America/New_York",
          }).format(new Date(startsAt))
        : "No date";
      return {
        title,
        subtitle: [date, venue].filter(Boolean).join(" · "),
      };
    },
  },
});
