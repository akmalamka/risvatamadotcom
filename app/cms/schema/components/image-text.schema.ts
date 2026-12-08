import { defineField, defineType } from 'sanity'

export const imageTextSchema = defineType({
  name: 'imageText',
  title: 'Image + Text',
  type: 'object',
  preview: {
    select: {
      titleEn: 'title.en',
      media: 'image',
    },
    prepare({ titleEn, media }) {
      return {
        title: 'Image + Text',
        subtitle: titleEn,
        media,
      }
    },
  },
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'imageWithAlt',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'localeString',
      validation: rule => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'localeBlockContent',
      validation: rule => rule.required(),
    }),
  ],
})