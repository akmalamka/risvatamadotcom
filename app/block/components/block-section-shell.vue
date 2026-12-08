<script setup lang="ts">
withDefaults(
  defineProps<{
    ariaLabelledby?: string
    sectionClass?: string
    innerClass?: string
    innerMaxClass?: string
  }>(),
  {
    innerMaxClass: 'max-w-4xl',
  },
)
</script>

<template>
  <section
    class="relative flex flex-col items-center overflow-visible px-4"
    :class="sectionClass"
    :aria-labelledby="ariaLabelledby"
  >
    <div
      class="relative w-full"
      :class="[innerMaxClass, innerClass]"
    >
      <slot />
    </div>
  </section>
</template>