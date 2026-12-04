import { defineType, defineField } from 'sanity'

export const perfumeVariantType = defineType({
  name: 'perfumeVariant',
  title: 'Perfume Variant',
  type: 'object',

  fields: [
    defineField({
      name: 'size',
      title: 'Bottle Size',
      type: 'string',
      placeholder: '50 ml',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'price',
      title: 'Selling Price',
      type: 'number',
      validation: (Rule) =>
        Rule.required().min(0),
    }),

    defineField({
      name: 'originalPrice',
      title: 'Original Price',
      type: 'number',
      validation: (Rule) =>
        Rule.min(0).custom((value, context) => {
          const parent = context.parent as {
            price?: number
          }

          if (
            value !== undefined &&
            parent?.price !== undefined &&
            value < parent.price
          ) {
            return 'Original price cannot be less than selling price'
          }

          return true
        }),
    }),
  ],

  preview: {
    select: {
      size: 'size',
      price: 'price',
    },

    prepare({ size, price }) {
      return {
        title: size,
        subtitle: `Price: ${price}`,
      }
    },
  },
})