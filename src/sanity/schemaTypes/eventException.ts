import { defineField, defineType } from "sanity";

export const eventExceptionType = defineType({
  name: "eventException",
  title: "Event exception",
  type: "document",
  description:
    "Cancel or move a single occurrence of a recurring event, without changing the rest of the series.",
  fields: [
    defineField({
      name: "series",
      title: "Recurring event",
      type: "reference",
      to: [{ type: "event" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "originalDate",
      title: "Original occurrence date",
      type: "date",
      description:
        "The date this occurrence would have happened, before any change (America/New_York).",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "action",
      title: "Action",
      type: "string",
      options: {
        list: [
          { title: "Cancel this occurrence", value: "cancel" },
          { title: "Reschedule / change this occurrence", value: "reschedule" },
        ],
        layout: "radio",
      },
      initialValue: "cancel",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "newStartsAt",
      title: "New date and time",
      type: "datetime",
      hidden: ({ parent }) => parent?.action !== "reschedule",
    }),
    defineField({
      name: "titleOverride",
      title: "Title for this occurrence (optional)",
      type: "string",
      hidden: ({ parent }) => parent?.action !== "reschedule",
    }),
    defineField({
      name: "venueOverride",
      title: "Venue for this occurrence (optional)",
      type: "string",
      hidden: ({ parent }) => parent?.action !== "reschedule",
    }),
    defineField({
      name: "descriptionOverride",
      title: "Description for this occurrence (optional)",
      type: "text",
      rows: 4,
      hidden: ({ parent }) => parent?.action !== "reschedule",
    }),
    defineField({
      name: "ticketUrlOverride",
      title: "Ticket / details URL for this occurrence (optional)",
      type: "url",
      hidden: ({ parent }) => parent?.action !== "reschedule",
    }),
  ],
  preview: {
    select: {
      seriesTitle: "series.title",
      originalDate: "originalDate",
      action: "action",
      newStartsAt: "newStartsAt",
    },
    prepare({ seriesTitle, originalDate, action, newStartsAt }) {
      const label =
        action === "cancel"
          ? `Cancelled ${originalDate}`
          : `Moved ${originalDate}${
              newStartsAt
                ? ` → ${new Intl.DateTimeFormat("en-US", {
                    dateStyle: "medium",
                    timeZone: "America/New_York",
                  }).format(new Date(newStartsAt))}`
                : ""
            }`;
      return {
        title: seriesTitle || "Event exception",
        subtitle: label,
      };
    },
  },
});
