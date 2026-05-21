import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'brand',
      title: 'Brand',
      type: 'object',
      fields: [
        defineField({name: 'mark', title: 'Brand mark', type: 'string'}),
        defineField({name: 'sub', title: 'Brand subtitle', type: 'string'}),
        defineField({name: 'homeAriaLabel', title: 'Home aria label', type: 'string'}),
      ],
    }),
    defineField({name: 'bookingUrl', title: 'Booking URL', type: 'url'}),
    defineField({name: 'instagramUrl', title: 'Instagram URL', type: 'url'}),
    defineField({name: 'instagramLabel', title: 'Instagram label', type: 'string'}),
    defineField({
      name: 'nav',
      title: 'Navigation labels',
      type: 'object',
      fields: [
        defineField({name: 'en', title: 'English', type: 'navLabels'}),
        defineField({name: 'ko', title: 'Korean', type: 'navLabels'}),
      ],
    }),
    defineField({
      name: 'serviceNav',
      title: 'Service navigation',
      type: 'array',
      of: [{type: 'serviceNavItem'}],
    }),
    defineField({
      name: 'footer',
      title: 'Footer labels',
      type: 'object',
      fields: [
        defineField({name: 'en', title: 'English', type: 'footerLabels'}),
        defineField({name: 'ko', title: 'Korean', type: 'footerLabels'}),
      ],
    }),
    defineField({
      name: 'inProgress',
      title: 'Translation in-progress notes',
      type: 'object',
      fields: [
        defineField({name: 'en', title: 'English fallback note', type: 'text'}),
        defineField({name: 'ko', title: 'Korean note', type: 'text'}),
      ],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Site Settings'}),
  },
})
