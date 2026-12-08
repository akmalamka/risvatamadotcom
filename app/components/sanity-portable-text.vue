<script setup lang="ts">
import { PortableText, type PortableTextVueComponents } from '@portabletext/vue'
import type { PortableTextBlock } from '@portabletext/types'
import { h, useAttrs, type VNode } from 'vue'

const props = withDefaults(
  defineProps<{
    value?: PortableTextBlock[] | null
    paragraphClass?: string
  }>(),
  {
    paragraphClass: 'm-0 text-sh1-sm text-white leading-[1.2] tracking-[0.02em] md:text-sh1',
  },
)

const attrs = useAttrs()

function blockHasContent(content: VNode[] | undefined): boolean {
  if (!content?.length) {
    return false
  }

  return content.some((node: VNode) => {
    if (node.props && 'text' in node.props) {
      const text = node.props.text
      return typeof text === 'string' && text.length > 0
    }
    if (typeof node.children === 'string') {
      return node.children.trim().length > 0
    }
    return Boolean(node.children && (node.children as unknown[]).length > 0)
  })
}

const components: Partial<PortableTextVueComponents> = {
  block: {
    normal: (_, { slots }) => {
      const content = slots.default?.()
      if (!blockHasContent(content)) {
        return null
      }
      return h(
        'p',
        {
          class: [props.paragraphClass, attrs.class],
        },
        content,
      )
    },
  },
  marks: {
    strong: (_, { slots }) => h('strong', { class: 'font-bold' }, slots.default?.()),
    em: (_, { slots }) => h('em', { class: 'italic' }, slots.default?.()),
  },
}
</script>

<template>
  <PortableText
    v-if="value?.length"
    :value="value"
    :components="components"
  />
</template>