import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Site title", type: "string" }),
    defineField({
      name: "logo",
      title: "Navigation logo",
      type: "image",
      description:
        "Shown in the top navigation bar. A wide image with a transparent background works best. Leave empty to use the default mark and text.",
      options: { hotspot: true },
    }),
    defineField({
      name: "favicon",
      title: "Favicon",
      type: "image",
      description:
        "The small icon shown in browser tabs. A square image (at least 64×64) works best. Leave empty to use the default icon.",
      options: { hotspot: true },
    }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({
      name: "heroHeadline",
      title: "Hero headline",
      type: "string",
      description: "The large headline on the home page.",
    }),
    defineField({
      name: "heroDescription",
      title: "Hero description",
      type: "text",
      rows: 3,
      description: "The paragraph under the hero headline.",
    }),
    defineField({
      name: "heroImage",
      title: "Hero image",
      type: "image",
      description:
        "Optional image shown beside the hero text, replacing the soundhole graphic.",
      options: { hotspot: true },
    }),
    defineField({
      name: "heroPrimaryButtonLabel",
      title: "Hero primary button label",
      type: "string",
    }),
    defineField({
      name: "heroPrimaryButtonUrl",
      title: "Hero primary button link",
      type: "string",
      description: "A path like /events or a full URL.",
    }),
    defineField({
      name: "heroSecondaryButtonLabel",
      title: "Hero secondary button label",
      type: "string",
    }),
    defineField({
      name: "heroSecondaryButtonUrl",
      title: "Hero secondary button link",
      type: "string",
      description: "A path like /about/our-story or a full URL.",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
    defineField({ name: "email", title: "Contact email", type: "string" }),
    defineField({
      name: "instagramUrl",
      title: "Instagram URL",
      type: "url",
    }),
    defineField({ name: "facebookUrl", title: "Facebook URL", type: "url" }),
  ],
  preview: {
    select: { title: "title" },
    prepare({ title }) {
      return { title: title || "Site settings" };
    },
  },
});
