import {defineField, defineType} from 'sanity'

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    defineField({
      name: 'locale',
      title: 'Locale',
      type: 'string',
      options: {
        list: [
          {title: 'English', value: 'en'},
          {title: 'Korean', value: 'ko'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'route',
      title: 'Public route',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'template',
      title: 'Template',
      type: 'string',
      options: {
        list: [
          {title: 'Home', value: 'home'},
          {title: 'Standard page', value: 'standard'},
          {title: 'Korean stub', value: 'koStub'},
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sections',
      title: 'Page sections',
      type: 'array',
      of: [
        {type: 'homeHeroSection'},
        {type: 'homeFinalCtaSection'},
        {type: 'heroSection'},
        {type: 'koStubSection'},
        {type: 'pillarsSection'},
        {type: 'servicesSection'},
        {type: 'teamSection'},
        {type: 'insetCardsSection'},
        {type: 'timelineSection'},
        {type: 'principlesSection'},
        {type: 'differenceSection'},
        {type: 'beforeAfterSection'},
        {type: 'topicSection'},
        {type: 'textSection'},
        {type: 'quoteSection'},
        {type: 'ctaSection'},
      ],
    }),
  ],
  preview: {
    select: {
      title: 'seo.title',
      subtitle: 'route',
    },
  },
})
