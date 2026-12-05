import { createFeaturedPerfumeSchema } from './helpers/createFeaturedPerfumeSchema'

export const popularProductType =
  createFeaturedPerfumeSchema({
    name: 'popularProduct',
    title: 'Popular Products',
  })