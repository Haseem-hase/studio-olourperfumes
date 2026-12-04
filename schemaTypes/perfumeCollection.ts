
import { defineType, defineField } from 'sanity'

export const perfumeCollectionType = defineType({
  name: 'perfumeCollection',
  title: 'Perfume Collection',
  type: 'document',

  fields: [
    // Perfume Name
    defineField({
      name: 'name',
      title: 'Perfume Name',
      type: 'string',
      validation: (Rule) =>
        Rule.required().min(2).max(100),
    }),

    // Slug
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    // Category Reference
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (Rule) => Rule.required(),
      options: {
        disableNew: true,
        filter: 'isActive == true',
      },
    }),

    // Short Description
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      validation: (Rule) =>
        Rule.required().max(250),
    }),

    // Main Product Image
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      description: 'Default image displayed on the perfume card',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'altText',
          title: 'Alternative Text',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
      ],
      validation: (Rule) => Rule.required().assetRequired(),
    }),

    // Hover Product Image
    defineField({
      name: 'hoverImage',
      title: 'Hover Image',
      type: 'image',
      description: 'Image displayed when hovering over the perfume card',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'altText',
          title: 'Alternative Text',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
      ],
      validation: (Rule) => Rule.required().assetRequired(),
    }),

    // Display Order
    defineField({
      name: 'displayOrder',
      title: 'Display Order',
      type: 'number',
      initialValue: 1,
      validation: (Rule) =>
        Rule.required().integer().min(1),
    }),

    // Active Status
    defineField({
      name: 'isActive',
      title: 'Active Status',
      type: 'boolean',
      initialValue: true,
      validation: (Rule) => Rule.required(),
    }),
  ],

  preview: {
    select: {
      title: 'name',
      category: 'category.name',
      media: 'mainImage',
      isActive: 'isActive',
    },

    prepare({ title, category, media, isActive }) {
      return {
        title,
        media,
        subtitle: `${category || 'No Category'} | ${
          isActive ? 'Active' : 'Inactive'
        }`,
      }
    },
  },

  orderings: [
    {
      title: 'Display Order',
      name: 'displayOrderAsc',
      by: [
        {
          field: 'displayOrder',
          direction: 'asc',
        },
      ],
    },
  ],
})
