import { defineType, defineField } from 'sanity'

export const perfumeImageType = defineType({
  name: 'perfumeImage',
  title: 'Perfume Image',
  type: 'image',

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

  validation: (Rule) => Rule.assetRequired(),
})