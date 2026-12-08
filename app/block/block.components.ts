import { LazyBlockHeroTitle, LazyBlockImageMarquee } from '#components'

export const BLOCK_COMPONENTS = {
  heroTitle: LazyBlockHeroTitle,
  imageMarquee: LazyBlockImageMarquee,
} as const

export type BlockComponentsKeys = keyof typeof BLOCK_COMPONENTS