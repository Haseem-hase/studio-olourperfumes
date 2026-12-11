
import {
  defineType,
  defineField,
  defineArrayMember,
} from 'sanity'

export const perfumeCollectionType = defineType({
  name: 'perfumeCollection',
  title: 'Perfume Collection',
  type: 'document',

  // Dashboard field groups
  groups: [
    {
      name: 'basic',
      title: 'Basic Information',
      default: true,
    },
    {
      name: 'pricing',
      title: 'Pricing',
    },
    {
      name: 'media',
      title: 'Media',
    },
    {
      name: 'details',
      title: 'Product Details',
    },
    {
      name: 'related',
      title: 'Related Products',
    },
    {
      name: 'settings',
      title: 'Settings',
    },
  ],

  fields: [
    // ==============================
    // BASIC INFORMATION
    // ==============================

    defineField({
      name: 'name',
      title: 'Perfume Name',
      type: 'string',
      group: 'basic',
      validation: (Rule) =>
        Rule.required().min(2).max(100),
    }),

    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'basic',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'breadcrumbLabel',
      title: 'Breadcrumb Label',
      type: 'string',
      group: 'basic',
      description: 'Short name displayed in breadcrumb navigation',
    }),

    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      group: 'basic',
      to: [{ type: 'category' }],
      options: {
        disableNew: true,
        filter: 'isActive == true',
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'gender',
      title: 'Gender',
      type: 'string',
      group: 'basic',
      description: 'Select the intended audience for this perfume.',
      options: {
        list: [
          { title: 'For Him', value: 'him' },
          { title: 'For Her', value: 'her' },
          { title: 'Unisex', value: 'unisex' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      group: 'basic',
      rows: 3,
      validation: (Rule) =>
        Rule.required().max(250),
    }),

    defineField({
      name: 'longDescription',
      title: 'Long Description',
      type: 'text',
      group: 'basic',
      rows: 6,
      validation: (Rule) => Rule.required(),
    }),

    // ==============================
    // PRICING & VARIANTS
    // ==============================

    defineField({
      name: 'variants',
      title: 'Perfume Variants',
      type: 'array',
      group: 'pricing',
      description:
        'The first variant will be used as the default product price and size.',

      of: [
        defineArrayMember({
          type: 'perfumeVariant',
        }),
      ],

      validation: (Rule) =>
        Rule.required().min(1).custom((variants) => {
          if (!variants) return true

          const sizes = variants.map((variant) => {
            const item = variant as { size?: string }
            return item.size?.trim().toLowerCase()
          }).filter(Boolean)

          return new Set(sizes).size === sizes.length
            ? true
            : 'Duplicate bottle sizes are not allowed'
        }),
    }),

    defineField({
      name: 'rating',
      title: 'Average Rating',
      type: 'number',
      group: 'pricing',
      initialValue: 0,
      validation: (Rule) =>
        Rule.min(0).max(5),
    }),

    defineField({
      name: 'reviews',
      title: 'Total Review Count',
      type: 'number',
      group: 'pricing',
      initialValue: 0,
      validation: (Rule) =>
        Rule.integer().min(0),
    }),

    // ==============================
    // PRODUCT MEDIA
    // ==============================

    defineField({
      name: 'mainImage',
      title: 'Main Image',
      type: 'perfumeImage',
      group: 'media',
      description:
        'Default image displayed on the perfume card and product details page',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'hoverImage',
      title: 'Hover Image',
      type: 'perfumeImage',
      group: 'media',
      description:
        'Image displayed when hovering over the perfume card',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'images',
      title: 'Additional Gallery Images',
      type: 'array',
      group: 'media',
      description:
        'Additional product detail images. Main image is included automatically by the query.',

      of: [
        defineArrayMember({
          type: 'perfumeImage',
        }),
      ],
    }),

    defineField({
      name: 'tabImage',
      title: 'Tab Image',
      type: 'perfumeImage',
      group: 'media',
      description:
        'Image displayed alongside the product information tabs',
    }),

    // ==============================
    // PRODUCT DETAILS
    // ==============================

    defineField({
      name: 'tabsContent',
      title: 'Product Tabs Content',
      type: 'object',
      group: 'details',

      fields: [
        defineField({
          name: 'about',
          title: 'About',
          type: 'perfumeTab',
        }),

        defineField({
          name: 'ingredients',
          title: 'Ingredients',
          type: 'perfumeTab',
        }),

        defineField({
          name: 'reviews',
          title: 'Reviews',
          type: 'perfumeTab',
        }),

        defineField({
          name: 'directionsForUse',
          title: 'Directions for Use',
          type: 'perfumeTab',
        }),
      ],
    }),

    // ==============================
    // RELATED PRODUCTS
    // ==============================

    defineField({
      name: 'relatedProducts',
      title: 'Related Products',
      type: 'array',
      group: 'related',

      description:
        'Select existing perfumes to display as related products',

      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'perfumeCollection' }],

          options: {
            disableNew: true,

            filter: ({ document }) => {
              const id = document._id.replace(
                /^drafts\./,
                ''
              )

              return {
                filter: `
                  isActive == true &&
                  !(_id in $excludedIds)
                `,
                params: {
                  excludedIds: [
                    id,
                    `drafts.${id}`,
                  ],
                },
              }
            },
          },
        }),
      ],

      validation: (Rule) => Rule.unique().max(8),
    }),

    // ==============================
    // SETTINGS
    // ==============================

    defineField({
      name: 'displayOrder',
      title: 'Display Order',
      type: 'number',
      group: 'settings',
      initialValue: 1,
      validation: (Rule) =>
        Rule.required().integer().min(1),
    }),

    defineField({
      name: 'isActive',
      title: 'Active Status',
      type: 'boolean',
      group: 'settings',
      initialValue: true,
      validation: (Rule) => Rule.required(),
    }),
  ],

  // ==============================
  // DASHBOARD PREVIEW
  // ==============================

  preview: {
    select: {
      title: 'name',
      category: 'category.name',
      media: 'mainImage',
      isActive: 'isActive',
      price: 'variants.0.price',
    },

    prepare({
      title,
      category,
      media,
      isActive,
      price,
    }) {
      return {
        title,
        media,
        subtitle: `${category || 'No Category'} | ${price ?? 'No Price'
          } | ${isActive ? 'Active' : 'Inactive'}`,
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
