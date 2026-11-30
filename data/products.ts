import { brand } from './config'
import { images } from './images'

export type Locale = 'en' | 'fr'
export type Product = {
  id: string
  slug: string
  name: Record<Locale, string>
  description: Record<Locale, string>
  price: number
  category: string
  color: string
  sizes: string[]
  image: string
  detailImage: string
  alt: Record<Locale, string>
  etsyUrl: string
  embroidery: Record<Locale, string>
  fabric: Record<Locale, string>
}

const raw = [
  ['fassi-emerald', 'The Fassi in Emerald', 'Le Fassi émeraude', 680, 'Heritage', 'Emerald', 0, 'Sfifa & hand-knotted aakad', 'Velvet & silk lining'],
  ['marrakchi-ruby', 'Marrakchi Ruby', 'Marrakchi rubis', 740, 'Wedding', 'Ruby', 1, 'Gold tarz embroidery', 'Silk brocade'],
  ['rabati-blue', 'Rabati in Majorelle', 'Rabati Majorelle', 620, 'Festive', 'Blue', 2, 'Fine sfifa braid', 'Textured silk'],
  ['tetouani-ivory', 'Tetouani Heirloom', 'Héritage Tétouanais', 890, 'Heritage', 'Ivory', 3, 'Silver hand embroidery', 'Ivory satin'],
  ['saffron-evening', 'Saffron at Dusk', 'Safran au crépuscule', 570, 'Festive', 'Gold', 4, 'Aakad buttons & sfifa', 'Silk velvet'],
  ['atlas-rose', 'Atlas Rose', 'Rose de l’Atlas', 540, 'Everyday', 'Rose', 5, 'Delicate hand stitching', 'Soft crepe'],
  ['andalusian-night', 'Andalusian Night', 'Nuit andalouse', 760, 'Wedding', 'Emerald', 6, 'Raised gold tarz', 'Velvet & silk'],
  ['cobalt-poem', 'Cobalt Poem', 'Poème cobalt', 595, 'Festive', 'Blue', 7, 'Intricate sfifa', 'Silk jacquard'],
  ['terracotta-soul', 'Terracotta Soul', 'Âme terracotta', 510, 'Everyday', 'Terracotta', 8, 'Traditional aakad', 'Linen-silk blend'],
  ['palace-garden', 'Palace Garden', 'Jardin du palais', 820, 'Heritage', 'Emerald', 9, 'Handwoven gold trim', 'Silk brocade'],
  ['ivory-moon', 'Ivory Moon', 'Lune ivoire', 930, 'Wedding', 'Ivory', 10, 'Pearl & gold embroidery', 'Silk satin'],
  ['desert-bloom', 'Desert Bloom', 'Fleur du désert', 565, 'Everyday', 'Ruby', 11, 'Fine hand-knotted sfifa', 'Lightweight crepe'],
] as const

export const products: Product[] = raw.map(([slug, en, fr, price, category, color, imageIndex, embroideryEn, fabricEn]) => ({
  id: slug,
  slug,
  name: { en, fr },
  description: { en: 'A one-of-a-kind expression of Moroccan artistry, made slowly by hand and intended to be treasured for generations.', fr: 'Une expression unique de l’art marocain, façonnée lentement à la main et pensée pour traverser les générations.' },
  price,
  category,
  color,
  sizes: ['S', 'M', 'L', 'Made to measure'],
  image: images.products[imageIndex].look,
  detailImage: images.products[imageIndex].detail,
  alt: { en: `${en} Moroccan caftan, editorial full look`, fr: `Caftan marocain ${fr}, vue éditoriale` },
  etsyUrl: brand.etsyShopUrl,
  embroidery: { en: embroideryEn, fr: 'Broderie artisanale traditionnelle' },
  fabric: { en: fabricEn, fr: 'Tissu sélectionné avec soin' },
}))
