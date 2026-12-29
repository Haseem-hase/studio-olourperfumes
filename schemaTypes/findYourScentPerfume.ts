import { defineField, defineType } from "sanity";

export const findYourScentPerfume = defineType({
  name: "findYourScentPerfume",
  title: "Find Your Scent Carousel",
  type: "document",

  fields: [
    defineField({
      name: "name",
      title: "Perfume Name",
      type: "string",
      description: "Displayed at the bottom of the carousel (e.g. OUD NOIR).",
      validation: (Rule) => Rule.required().min(1),
    }),

    defineField({
      name: "image",
      title: "Bottle Image (Transparent PNG/WebP)",
      type: "image",
      description:
        "Transparent PNG/WebP bottle shot (1:1 square works best with the 3.2 x 3.2 plane).",
      options: { hotspot: false },
      fields: [
        defineField({
          name: "altText",
          title: "Alt Text",
          type: "string",
          description: "Describe the bottle image for accessibility.",
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "glow",
      title: "Glow Color (Hex)",
      type: "string",
      description:
        "Hex color for background glow & torch light (e.g. #c9742f).",
      validation: (Rule) =>
        Rule.required().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, {
          name: "hex color",
        }),
    }),

    defineField({
      name: "perfume",
      title: "Linked Perfume (Optional)",
      type: "reference",
      to: [{ type: "perfumeCollection" }],
      description:
        "Optional link to an existing perfume in Perfume Collection (for future navigation to /collections/[slug]).",
      options: {
        disableNew: true,
        filter: `
          isActive == true &&
          category->isActive == true &&
          defined(slug.current)
        `,
      },
    }),

    defineField({
      name: "displayOrder",
      title: "Display Order",
      type: "number",
      description: "Controls the order bottles appear in the wheel (1, 2, 3...).",
      initialValue: 1,
      validation: (Rule) => Rule.required().integer().min(1),
    }),

    defineField({
      name: "isActive",
      title: "Active",
      type: "boolean",
      description: "Toggle visibility without deleting.",
      initialValue: true,
      validation: (Rule) => Rule.required(),
    }),
  ],

  orderings: [
    {
      title: "Display Order",
      name: "displayOrderAsc",
      by: [{ field: "displayOrder", direction: "asc" }],
    },
  ],

  preview: {
    select: {
      title: "name",
      media: "image",
      glow: "glow",
      order: "displayOrder",
      isActive: "isActive",
    },
    prepare({ title, media, glow, order, isActive }) {
      return {
        title: title || "Untitled Perfume",
        subtitle: `Order: ${order ?? 1} | Glow: ${glow || "N/A"} | ${
          isActive ? "Active" : "Inactive"
        }`,
        media,
      };
    },
  },
});
