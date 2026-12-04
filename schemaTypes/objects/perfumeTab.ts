import {
  defineType,
  defineField,
  defineArrayMember,
} from 'sanity'

export const perfumeTabType = defineType({
  name: 'perfumeTab',
  title: 'Perfume Tab',
  type: 'object',

  fields: [
    defineField({
      name: 'title',
      title: 'Tab Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'subtitle',
      title: 'Subtitle',
      type: 'string',
    }),

    defineField({
      name: 'sections',
      title: 'Content Sections',
      type: 'array',

      of: [
        defineArrayMember({
          type: 'object',

          fields: [
            defineField({
              name: 'heading',
              title: 'Section Heading',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'content',
              title: 'Section Content',
              type: 'text',
              rows: 4,
              validation: (Rule) => Rule.required(),
            }),
          ],

          preview: {
            select: {
              title: 'heading',
              subtitle: 'content',
            },
          },
        }),
      ],
    }),

    defineField({
      name: 'additionalInfo',
      title: 'Additional Information',
      type: 'text',
      rows: 3,
    }),
  ],
})