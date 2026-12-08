<script setup lang="ts">
import { pickLocalePortableText } from '~/sanity/pick-locale-portable-text'
import { pickLocaleString } from '~/sanity/pick-locale-string'
import type { ImageTextBlock } from '~/sanity/sanity.types'

const props = defineProps<{
  data: ImageTextBlock
}>()

const { locale } = useI18n()

const title = computed(() =>
  pickLocaleString(props.data.title, locale.value),
)

const body = computed(() =>
  pickLocalePortableText(props.data.body, locale.value),
)

const image = computed(() => props.data.image)

const hasImage = computed(() =>
  Boolean(image.value?.url && image.value.width && image.value.height),
)

const headingId = computed(() => `image-text-heading-${props.data._key}`)
</script>

<template>
  <BlockSectionShell
    v-if="hasImage && title"
    :aria-labelledby="headingId"
    section-class="py-10 md:py-16"
    inner-max-class="max-w-[76.4375rem]"
    inner-class="flex flex-col gap-[48px] md:flex-row md:items-start md:gap-[144px]"
  >
    <div class="w-full max-w-[min(100%,478px)] shrink-0 overflow-hidden rounded-3 bg-grey-medium">
      <img
        :src="image!.url"
        :alt="image!.alt ?? ''"
        :width="image!.width"
        :height="image!.height"
        class="block aspect-[478/570] h-auto w-full object-cover"
        loading="lazy"
        decoding="async"
      >
    </div>

    <div class="flex min-w-0 flex-1 flex-col gap-6 text-left md:gap-8">
      <h2
        :id="headingId"
        class="m-0 text-h5-sm font-medium text-white leading-[1.2] tracking-[-0.02em] md:text-[2.5rem]"
      >
        {{ title }}
      </h2>
      <SanityPortableText :blocks="body as any" />
    </div>
  </BlockSectionShell>
</template>