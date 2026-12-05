import { defineType, defineField } from 'sanity'

interface FeaturedPerfumeSchemaOptions {
  name: string
  title: string
}

export function createFeaturedPerfumeSchema({
  name,
  title,
}: FeaturedPerfumeSchemaOptions) {
  return defineType({
    name,
    title,
    type: 'document',

    fields: [
      // ==============================
      // PERFUME REFERENCE
      // ==============================

      defineField({
        name: 'perfume',
        title: 'Select Perfume',
        type: 'reference',

        description:
          'Select an existing perfume from Perfume Collection',

        to: [{ type: 'perfumeCollection' }],

        options: {
          disableNew: true,

          filter: `
            isActive == true &&
            category->isActive == true
          `,
        },

        validation: (Rule) =>
          Rule.required().custom(
            async (value, context) => {
              if (!value?._ref) return true

              const client = context
                .getClient({
                  apiVersion: '2026-12-01',
                })
                .withConfig({
                  useCdn: false,
                  perspective: 'raw',
                })

              const currentId =
                context.document?._id.replace(
                  /^drafts\./,
                  ''
                ) ?? ''

              const count = await client.fetch<number>(
                `count(*[
                  _type == $type &&
                  perfume._ref == $perfumeId &&
                  !(_id in $excludedIds)
                ])`,
                {
                  type: name,
                  perfumeId: value._ref.replace(
                    /^drafts\./,
                    ''
                  ),
                  excludedIds: [
                    currentId,
                    `drafts.${currentId}`,
                  ],
                }
              )

              return count === 0
                ? true
                : 'This perfume is already added to this section'
            }
          ),
      }),

      // ==============================
      // DISPLAY ORDER
      // ==============================

      defineField({
        name: 'displayOrder',
        title: 'Display Order',
        type: 'number',

        description:
          'Controls the display position within this section',

        initialValue: 1,

        validation: (Rule) =>
          Rule.required().integer().min(1),
      }),

      // ==============================
      // ACTIVE STATUS
      // ==============================

      defineField({
        name: 'isActive',
        title: 'Active Status',
        type: 'boolean',

        description:
          'Controls visibility within this section',

        initialValue: true,

        validation: (Rule) =>
          Rule.required(),
      }),
    ],

    // ==============================
    // DASHBOARD PREVIEW
    // ==============================

    preview: {
      select: {
        title: 'perfume.name',
        media: 'perfume.mainImage',
        price: 'perfume.variants.0.price',
        displayOrder: 'displayOrder',
        isActive: 'isActive',
        perfumeIsActive: 'perfume.isActive',
      },

      prepare({
        title,
        media,
        price,
        displayOrder,
        isActive,
        perfumeIsActive,
      }) {
        const status = !perfumeIsActive
          ? 'Perfume Inactive'
          : isActive
            ? 'Active'
            : 'Inactive'

        return {
          title: title || 'No Perfume Selected',

          media,

          subtitle: `Order: ${
            displayOrder ?? 1
          } | Price: ${
            price ?? 'N/A'
          } | ${status}`,
        }
      },
    },

    // ==============================
    // DISPLAY ORDER
    // ==============================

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
}