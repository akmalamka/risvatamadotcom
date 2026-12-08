import { LazyBlockHeroTitle, LazyBlockImageMarquee, LazyBlockImageText } from '#components'

export const BLOCK_COMPONENTS = {
  heroTitle: LazyBlockHeroTitle,
  imageMarquee: LazyBlockImageMarquee,
  imageText: LazyBlockImageText,
} as const

export type BlockComponentsKeys = keyof typeof BLOCK_COMPONENTS