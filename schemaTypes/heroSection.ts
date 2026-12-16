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

    defineField({
      name: "heading",
      title: "Overlay Heading (Optional)",
      type: "text",
      rows: 2,
      description: "Optional title displayed over the banner image.",
    }),

    defineField({
      name: "titleColor",
      title: "Title Color (Hex)",
      type: "string",
      description: "Hex color such as #FFFFFF or #0B0F14.",
      initialValue: "#FFFFFF",
    }),

    defineField({
      name: "titleWeight",
      title: "Title Font Weight",
      type: "string",
      options: {
        list: [
          { title: "Normal (400)", value: "normal" },
          { title: "Medium (500)", value: "medium" },
          { title: "Semi Bold (600)", value: "semibold" },
          { title: "Bold (700)", value: "bold" },
          { title: "Extra Bold (800)", value: "extrabold" },
        ],
      },
      initialValue: "bold",
    }),

    defineField({
      name: "titleUppercase",
      title: "Uppercase Title",
      type: "boolean",
      initialValue: false,
    }),

    defineField({
      name: "titleSize",
      title: "Title Size",
      type: "string",
      options: {
        list: [
          { title: "Small", value: "sm" },
          { title: "Medium", value: "md" },
          { title: "Large", value: "lg" },
          { title: "Extra Large", value: "xl" },
        ],
      },
      initialValue: "lg",
    }),

    defineField({
      name: "contentPosition",
      title: "Title & Button Position",
      type: "string",
      options: {
        list: [
          { title: "Top Left", value: "top-left" },
          { title: "Top Center", value: "top-center" },
          { title: "Top Right", value: "top-right" },
          { title: "Center Left", value: "center-left" },
          { title: "Center", value: "center" },
          { title: "Center Right", value: "center-right" },
          { title: "Bottom Left", value: "bottom-left" },
          { title: "Bottom Center", value: "bottom-center" },
          { title: "Bottom Right", value: "bottom-right" },
        ],
      },
      initialValue: "bottom-left",
    }),

    defineField({
      name: "ctaButton",
      title: "CTA Button (Optional)",
      type: "object",
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({
          name: "text",
          title: "Button Text",
          type: "string",
          description: "Leave empty if this slide should not show a button.",
        }),
        defineField({
          name: "link",
          title: "Button Link",
          type: "string",
          description: "Example: /collections or /collections/oud-noir",
        }),
        defineField({
          name: "backgroundColor",
          title: "Background Color (Hex)",
          type: "string",
          initialValue: "#8A9F6A",
        }),
        defineField({
          name: "textColor",
          title: "Text Color (Hex)",
          type: "string",
          initialValue: "#FFFFFF",
        }),
        defineField({
          name: "borderRadius",
          title: "Border Radius",
          type: "string",
          options: {
            list: [
              { title: "Square (0px)", value: "none" },
              { title: "Small (6px)", value: "sm" },
              { title: "Medium (10px)", value: "md" },
              { title: "Large (16px)", value: "lg" },
              { title: "Pill (Full)", value: "full" },
            ],
          },
          initialValue: "full",
        }),
      ],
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