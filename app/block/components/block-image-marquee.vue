<script setup lang="ts">
import { useEventListener, useResizeObserver } from '@vueuse/core'
import type { AnimationPlaybackControls } from 'motion'
import { animate } from 'motion'

import type { ImageMarqueeBlock, MarqueeImage } from '~/sanity/sanity.types'

const MARQUEE_DURATION_SECONDS = 40
const GROUP_COPIES = [1, 2] as const
const MD_BREAKPOINT = '(min-width: 768px)'
const ROW_HEIGHT_MOBILE = 120
const ROW_HEIGHT_DESKTOP = 200

type ValidMarqueeImage = MarqueeImage & {
  url: string
  width: number
  height: number
}

type SequenceImage = ValidMarqueeImage & {
  loopKey: string
}

const props = defineProps<{
  data: ImageMarqueeBlock
}>()

const { t } = useI18n()

const viewportRef = ref<HTMLElement | null>(null)
const trackRef = ref<HTMLElement | null>(null)
const firstGroupRef = ref<HTMLElement | null>(null)

const viewportWidth = ref(0)
const sequenceRepeats = ref(1)

let controls: AnimationPlaybackControls | undefined
let lastLoopDistance = 0
let lastScrollY = 0
/** 1 = left (scroll down), -1 = right (scroll up) */
let playbackSpeed = 1

function isValidMarqueeImage(image: MarqueeImage): image is ValidMarqueeImage {
  return Boolean(
    image.url
    && image.width
    && image.height
    && image.width > 0
    && image.height > 0,
  )
}

const images = computed(() =>
  (props.data.images ?? []).filter(isValidMarqueeImage),
)

const showMarquee = computed(() => images.value.length >= 2)

const sequence = computed((): SequenceImage[] => {
  const list = images.value
  const repeats = sequenceRepeats.value
  const items: SequenceImage[] = []

  for (let repeat = 0; repeat < repeats; repeat++) {
    for (const image of list) {
      items.push({
        ...image,
        loopKey: `${repeat}-${image._key}`,
      })
    }
  }

  return items
})

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function rowHeightPx() {
  return window.matchMedia(MD_BREAKPOINT).matches
    ? ROW_HEIGHT_DESKTOP
    : ROW_HEIGHT_MOBILE
}

function gapPx() {
  const el = firstGroupRef.value ?? trackRef.value
  if (!el) {
    return 24
  }

  const raw = getComputedStyle(el).columnGap || getComputedStyle(el).gap
  const parsed = Number.parseFloat(raw)

  return Number.isFinite(parsed) ? parsed : 24
}

function estimateOneSetWidth() {
  const list = images.value
  if (!list.length) {
    return 0
  }

  const height = rowHeightPx()
  const gap = gapPx()
  const itemsWidth = list.reduce(
    (sum, image) => sum + height * (image.width / image.height),
    0,
  )

  return itemsWidth + gap * (list.length - 1)
}

function updateSequenceRepeats() {
  const oneSet = estimateOneSetWidth()
  const width = viewportWidth.value

  if (oneSet <= 0 || width <= 0) {
    sequenceRepeats.value = 1
    return
  }

  sequenceRepeats.value = Math.max(1, Math.ceil(width / oneSet))
}

function stopMarquee() {
  controls?.stop()
  controls = undefined

  const track = trackRef.value
  if (track) {
    track.style.transform = ''
  }
}

function bindFirstGroup(el: unknown) {
  firstGroupRef.value = el instanceof HTMLElement ? el : null
}

function applyPlaybackSpeed() {
  if (controls) {
    controls.speed = playbackSpeed
  }
}

function setPlaybackSpeed(next: number) {
  const speed = next < 0 ? -1 : 1
  if (speed === playbackSpeed) {
    return
  }

  playbackSpeed = speed
  applyPlaybackSpeed()
}

function onWindowScroll() {
  const y = window.scrollY
  const delta = y - lastScrollY
  lastScrollY = y

  if (delta === 0) {
    return
  }

  setPlaybackSpeed(delta)
}

function onWindowWheel(event: WheelEvent) {
  if (event.deltaY === 0) {
    return
  }

  setPlaybackSpeed(event.deltaY)
}

function loopDistancePx() {
  const track = trackRef.value
  if (!track) {
    return 0
  }

  const groups = track.querySelectorAll<HTMLElement>('.block-image-marquee__group')
  const firstGroup = groups[0]
  const secondGroup = groups[1]
  if (!firstGroup || !secondGroup) {
    return 0
  }

  return secondGroup.offsetLeft - firstGroup.offsetLeft
}

function startMarquee() {
  const track = trackRef.value
  if (!track || prefersReducedMotion()) {
    stopMarquee()
    return
  }

  const distance = loopDistancePx()
  if (distance <= 0) {
    stopMarquee()
    return
  }

  if (controls && distance === lastLoopDistance) {
    return
  }

  stopMarquee()
  lastLoopDistance = distance

  controls = animate(
    track,
    { x: [0, -distance] },
    {
      duration: MARQUEE_DURATION_SECONDS,
      ease: 'linear',
      repeat: Infinity,
    },
  )
  applyPlaybackSpeed()
}

function syncMarquee() {
  viewportWidth.value = viewportRef.value?.clientWidth ?? 0
  updateSequenceRepeats()
  nextTick(() => {
    startMarquee()
  })
}

useResizeObserver(viewportRef, () => {
  syncMarquee()
})

useResizeObserver(firstGroupRef, () => {
  nextTick(() => {
    startMarquee()
  })
})

watch(images, () => {
  nextTick(() => {
    syncMarquee()
  })
})

useEventListener(window, 'scroll', onWindowScroll, { passive: true })
useEventListener(window, 'wheel', onWindowWheel, { passive: true })

onMounted(() => {
  lastScrollY = window.scrollY
  syncMarquee()
})

onUnmounted(() => {
  lastLoopDistance = 0
  stopMarquee()
})
</script>

<template>
  <section
    v-if="showMarquee"
    class="block-image-marquee"
    :aria-label="t('home.imageMarquee')"
  >
    <div
      ref="viewportRef"
      class="block-image-marquee__viewport"
    >
      <div
        ref="trackRef"
        class="block-image-marquee__track"
      >
        <ul
          v-for="copy in GROUP_COPIES"
          :key="copy"
          :ref="copy === 1 ? bindFirstGroup : undefined"
          class="block-image-marquee__group"
          :aria-hidden="copy > 1 ? true : undefined"
        >
          <li
            v-for="image in sequence"
            :key="`${copy}-${image.loopKey}`"
            class="block-image-marquee__item"
            :style="{ aspectRatio: `${image.width} / ${image.height}` }"
          >
            <img
              :src="image.url"
              :alt="image.alt || ''"
              :width="image.width"
              :height="image.height"
              class="block-image-marquee__img"
              decoding="async"
              loading="lazy"
            >
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.block-image-marquee {
  --marquee-gap: 1.5rem;
  --marquee-row-height: 7.5rem;

  width: calc(100% + 2 * var(--layout-margin));
  margin-inline: calc(-1 * var(--layout-margin));
  padding-block: 1.5rem 2.5rem;
}

@media (min-width: 768px) {
  .block-image-marquee {
    --marquee-row-height: 12.5rem;
    padding-block: 2rem 2.5rem;
  }
}

.block-image-marquee__viewport {
  overflow: hidden;
  contain: paint;
}

.block-image-marquee__track,
.block-image-marquee__group {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: var(--marquee-gap);
}

.block-image-marquee__track {
  width: max-content;
}

.block-image-marquee__group {
  margin: 0;
  padding: 0;
  list-style: none;
}

.block-image-marquee__item {
  position: relative;
  flex-shrink: 0;
  height: var(--marquee-row-height);
  overflow: hidden;
  background: #d9d9d9;
}

.block-image-marquee__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
