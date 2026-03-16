import { contentItems } from './content'

export const pinStats = {
  pins: contentItems.length,
  saves: '12.4k+',
  followers: '3.1k+',
}

export const pins = contentItems.map((item) => ({
  id: item.id,
  category: item.category,
  title: item.title,
  image: item.pinImage,
  pinterestUrl: item.pinterestUrl,
  slug: item.slug,
}))
