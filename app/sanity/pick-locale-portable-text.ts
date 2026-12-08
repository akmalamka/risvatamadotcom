import type { PortableTextBlock } from '@portabletext/types'

import type { LocaleBlockContent } from './sanity.types'

export function pickLocalePortableText(
  field: LocaleBlockContent | null | undefined,
  locale: string,
): PortableTextBlock[] {
  if (!field) {
    return []
  }

  const code = locale === 'id' ? 'id' : 'en'
  const blocks = field[code] ?? field.en
  return blocks ?? []
}