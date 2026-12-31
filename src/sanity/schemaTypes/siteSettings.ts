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
