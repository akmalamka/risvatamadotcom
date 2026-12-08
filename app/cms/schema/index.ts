import type { SchemaTypeDefinition } from 'sanity'

import { heroTitleSchema } from './components/hero-title.schema'
import { imageMarqueeSchema } from './components/image-marquee.schema'
import { imageTextSchema } from './components/image-text.schema'
import { imageWithAlt } from './fields/image-with-alt'
import { localeBlockContent } from './fields/locale-block-content'
import { localeString } from './fields/locale-string'
import { sanityBlock } from './fields/sanity-block'
import { layoutFooter } from './footer'
import { pagesSchema } from './pages.schema'

export const schemaTypes: SchemaTypeDefinition[] = [
  localeString,
  sanityBlock,
  localeBlockContent,
  imageWithAlt,
  heroTitleSchema,
  imageMarqueeSchema,
  imageTextSchema,
  pagesSchema,
  layoutFooter,
]