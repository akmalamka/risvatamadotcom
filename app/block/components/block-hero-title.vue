<script setup lang="ts">
import { pickLocaleString } from '~/sanity/pick-locale-string'
import type { HeroTitleBlock } from '~/sanity/sanity.types'

const props = defineProps<{
  data: HeroTitleBlock
}>()

const { locale } = useI18n()

const title = computed(() =>
  pickLocaleString(props.data.title, locale.value),
)

const subtitle = computed(() =>
  pickLocaleString(props.data.subtitle, locale.value),
)

const hasSubtitle = computed(() => subtitle.value.trim().length > 0)
</script>

<template>
  <BlockSectionShell
    aria-labelledby="hero-title-heading"
    section-class="pb-16 pt-12 text-center md:pb-24 md:pt-16"
    inner-class="flex flex-col items-center"
  >
    <div
      class="pointer-events-none absolute inset-y-0 left-1/2 z-base w-[min(528px,70vw)] max-w-[90vw] -translate-x-1/2"
      aria-hidden="true"
    >
      <div class="absolute inset-[-30.92%_-23.48%]">
        <img
          src="/images/hero-ellipse-gradient.svg"
          alt=""
          class="block size-full max-w-none"
        >
      </div>
    </div>
    <h1
      id="hero-title-heading"
      class="relative z-content m-0 text-h4-sm text-white tracking-[-0.02em] md:text-h4"
    >
      {{ title }}
    </h1>
    <p
      v-if="hasSubtitle"
      class="relative z-content m-0 mt-8 max-w-sm text-sh1-sm text-white leading-[1.15] tracking-[0.04em] md:mt-12 md:max-w-md"
    >
      {{ subtitle }}
    </p>
  </BlockSectionShell>
</template>