import { defineField, defineType } from "sanity";

export const heroSection = defineType({
  name: "heroSection",
  title: "Hero Section",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Banner Title",
      type: "string",
      description: "Internal name to identify the banner.",
    }),

    defineField({
      name: "image",
      title: "Banner Image",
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
      name: "displayOrder",
      title: "Display Order",
      type: "number",
      description: "Controls the order of banners in the slider.",
      initialValue: 1,
      validation: (Rule) =>
        Rule.required().integer().min(1),
    }),

    defineField({
      name: "isActive",
      title: "Active",
      type: "boolean",
      description: "Enable or disable this banner on the website.",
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
      order: "displayOrder",
      isActive: "isActive",
    },
    prepare({ title, media, order, isActive }) {
      return {
        title: title || `Banner ${order}`,
        subtitle: `Order: ${order} | ${
          isActive ? "Active" : "Inactive"
        }`,
        media,
      };
    },
  },
});