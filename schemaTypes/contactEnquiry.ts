import { defineType, defineField } from 'sanity'

export const contactEnquiry = defineType({
  name: 'contactEnquiry',
  title: 'Contact Enquiries',
  type: 'document',

  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required().min(2).max(100),
    }),

    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    }),

    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      validation: (Rule) =>
        Rule.required().regex(/^\+?[0-9\s()-]{7,20}$/),
    }),

    defineField({
      name: 'message',
      title: 'Message',
      type: 'text',
      rows: 5,
      validation: (Rule) => Rule.required().max(2000),
    }),
  ],

  preview: {
    select: {
      title: 'name',
      subtitle: 'email',
    },
  },

  orderings: [
    {
      title: 'Newest First',
      name: 'newestFirst',
      by: [
        { field: '_createdAt', direction: 'desc' },
      ],
    },
    {
      title: 'Oldest First',
      name: 'oldestFirst',
      by: [
        { field: '_createdAt', direction: 'asc' },
      ],
    },
  ],
})