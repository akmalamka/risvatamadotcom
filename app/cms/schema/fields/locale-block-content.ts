import { defineField, defineType } from 'sanity'

export const localeBlockContent = defineType({
  name: 'localeBlockContent',
  title: 'Localized rich text',
  type: 'object',
  fields: [
    defineField({
      name: 'en',
      title: 'English',
      type: 'sanityBlock',
    }),
    defineField({
      name: 'id',
      title: 'Indonesian',
      type: 'sanityBlock',
    }),
  ],
})