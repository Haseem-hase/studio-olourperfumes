import { defineField, defineType } from "sanity";

export const categoryBentoCard = defineType({
  name: "categoryBentoCard",
  title: "Category Bento Card",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Card Title",
      type: "string",
      description: "Title displayed on the landscape card.",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "image",
      title: "Card Image",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: "altText",
          title: "Alternative Text",
          type: "string",
          description: "Describe the image for accessibility.",
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "perfume",
      title: "Linked Perfume",
      type: "reference",
      to: [{ type: "perfumeCollection" }],
      description:
        "Select the perfume to open when the customer clicks this card.",
      options: {
        disableNew: true,
        filter: `
          isActive == true &&
          category->isActive == true &&
          defined(slug.current)
        `,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "displayOrder",
      title: "Display Order",
      type: "number",
      description: "1 for the first card, 2 for the second card.",
      initialValue: 1,
      validation: (Rule) =>
        Rule.required().integer().min(1).max(2),
    }),

    defineField({
      name: "isActive",
      title: "Active",
      type: "boolean",
      description: "Show or hide this card on the website.",
      initialValue: true,
      validation: (Rule) => Rule.required(),
    }),
  ],

  orderings: [
    {
      title: "Display Order",
      name: "displayOrderAsc",
      by: [
        {
          field: "displayOrder",
          direction: "asc",
        },
      ],
    },
  ],

  preview: {
    select: {
      title: "title",
      media: "image",
      perfumeName: "perfume.name",
      order: "displayOrder",
      isActive: "isActive",
    },

    prepare({ title, media, perfumeName, order, isActive }) {
      return {
        title: title || "Untitled Bento Card",
        subtitle: `Order: ${order} | ${
          perfumeName || "No perfume selected"
        } | ${isActive ? "Active" : "Inactive"}`,
        media,
      };
    },
  },
});