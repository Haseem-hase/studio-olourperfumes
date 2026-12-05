import { createFeaturedPerfumeSchema } from './helpers/createFeaturedPerfumeSchema'

export const bestSellerType =
  createFeaturedPerfumeSchema({
    name: 'bestSeller',
    title: 'Best Sellers',
  })