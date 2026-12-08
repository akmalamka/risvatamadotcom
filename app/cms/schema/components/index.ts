import { defineArrayMember } from 'sanity'

export const componentMembers = [
  defineArrayMember({
    name: 'heroTitle',
    type: 'heroTitle',
  }),
  defineArrayMember({
    name: 'imageMarquee',
    type: 'imageMarquee',
  }),
  defineArrayMember({
    name: 'imageText',
    type: 'imageText',
  }),
]