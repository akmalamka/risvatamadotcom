import { defineArrayMember, defineField, defineType } from 'sanity'

export const imageMarqueeSchema = defineType({
  name: 'imageMarquee',
  title: 'Image Marquee',
  type: 'object',
  preview: {
    select: {
      image0: 'images.0.asset',
      count: 'images',
    },
    prepare({ image0, count }) {
      const n = Array.isArray(count) ? count.length : 0
      return {
        title: 'Image Marquee',
        subtitle: n === 1 ? '1 image' : `${n} images`,
        media: image0,
      }
    },
  },
  fields: [
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'imageWithAlt',
        }),
      ],
      validation: rule =>
        rule.required().min(2).error('Add at least 2 images for the marquee'),
    }),
  ],
})