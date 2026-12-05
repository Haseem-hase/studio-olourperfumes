import { createFeaturedPerfumeSchema } from './helpers/createFeaturedPerfumeSchema'

export const signatureFavoriteType =
  createFeaturedPerfumeSchema({
    name: 'signatureFavorite',
    title: 'Signature Favorites',
  })