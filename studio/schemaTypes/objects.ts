import {defineArrayMember, defineField, defineType} from 'sanity'

const htmlDescription =
  'Small inline HTML is allowed for emphasis, for example <em>...</em>, <strong>...</strong>, and &amp;.'

const sectionBase = [
  defineField({
    name: 'tone',
    title: 'Background tone',
    type: 'string',
    options: {
      list: [
        {title: 'Default cream', value: 'default'},
        {title: 'Alternate cream', value: 'alt'},
        {title: 'Dark', value: 'dark'},
      ],
    },
  }),
  defineField({
    name: 'pad',
    title: 'Padding',
    type: 'string',
    options: {
      list: [
        {title: 'Default', value: 'default'},
        {title: 'Large', value: 'lg'},
      ],
    },
  }),
  defineField({name: 'id', title: 'Section anchor ID', type: 'string'}),
]

export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({name: 'title', title: 'Meta title', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'description', title: 'Meta description', type: 'text', rows: 3, validation: (Rule) => Rule.required()}),
  ],
})

export const navLabels = defineType({
  name: 'navLabels',
  title: 'Navigation labels',
  type: 'object',
  fields: [
    'about',
    'services',
    'experience',
    'insurance',
    'emergency',
    'book',
    'home',
    'menuOpen',
    'menuClose',
  ].map((name) => defineField({name, type: 'string'})),
})

export const footerLabels = defineType({
  name: 'footerLabels',
  title: 'Footer labels',
  type: 'object',
  fields: [
    'services',
    'practice',
    'contact',
    'address',
    'bilingual',
    'formerly',
    'experienceLink',
    'teamLink',
    'insuranceLink',
    'nyc',
    'bookLink',
    'rights',
  ].map((name) => defineField({name, type: 'string'})),
})

export const serviceNavItem = defineType({
  name: 'serviceNavItem',
  title: 'Service navigation item',
  type: 'object',
  fields: [
    defineField({name: 'key', type: 'string'}),
    defineField({name: 'href', type: 'string'}),
    defineField({
      name: 'label',
      type: 'object',
      fields: [
        defineField({name: 'en', title: 'English label', type: 'string'}),
        defineField({name: 'ko', title: 'Korean label', type: 'string'}),
      ],
    }),
  ],
  preview: {
    select: {title: 'label.en', subtitle: 'href'},
  },
})

export const ctaButton = defineType({
  name: 'ctaButton',
  title: 'Button',
  type: 'object',
  fields: [
    defineField({name: 'label', title: 'Label', type: 'string'}),
    defineField({name: 'href', title: 'Link', type: 'url'}),
    defineField({
      name: 'variant',
      title: 'Variant',
      type: 'string',
      options: {
        list: [
          {title: 'Outline', value: 'outline'},
          {title: 'Solid', value: 'solid'},
        ],
      },
    }),
  ],
})

export const contentImage = defineType({
  name: 'contentImage',
  title: 'Image',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'CMS image replacement',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'localImagePath',
      title: 'Original local image path',
      type: 'string',
      description: 'Fallback used by the Astro site until a CMS image is uploaded.',
    }),
    defineField({name: 'alt', title: 'Alt text', type: 'string'}),
  ],
})

export const heroSection = defineType({
  name: 'heroSection',
  title: 'Hero section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'subline', title: 'Subline', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'insetHtml', title: 'Inset text', type: 'text', rows: 3, description: htmlDescription}),
    defineField({name: 'bodyHtml', title: 'Body', type: 'text', rows: 5, description: htmlDescription}),
    defineField({name: 'button', title: 'Button', type: 'ctaButton'}),
  ],
  preview: {select: {title: 'headingHtml', subtitle: 'eyebrow'}},
})

export const homeHeroSection = defineType({
  name: 'homeHeroSection',
  title: 'Home hero section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'subline', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'tagline', type: 'string'}),
    defineField({
      name: 'bodyHtml',
      title: 'Body paragraphs',
      type: 'array',
      of: [defineArrayMember({type: 'text', rows: 3})],
      description: htmlDescription,
    }),
    defineField({name: 'insetHtml', title: 'Inset text', type: 'text', rows: 4, description: htmlDescription}),
    defineField({name: 'button', type: 'ctaButton'}),
  ],
  preview: {select: {title: 'headingHtml', subtitle: 'eyebrow'}},
})

export const homeFinalCtaSection = defineType({
  name: 'homeFinalCtaSection',
  title: 'Home final CTA',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'eyebrow', type: 'string', description: htmlDescription}),
    defineField({name: 'bodyHtml', title: 'Body', type: 'text', rows: 4, description: htmlDescription}),
    defineField({name: 'button', type: 'ctaButton'}),
  ],
})

export const koStubSection = defineType({
  name: 'koStubSection',
  title: 'Korean stub section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'introHtml', title: 'Intro', type: 'text', rows: 4, description: htmlDescription}),
    defineField({name: 'englishHref', title: 'English page href', type: 'string'}),
    defineField({name: 'englishLabel', title: 'English link label', type: 'string'}),
    defineField({name: 'button', type: 'ctaButton'}),
  ],
})

export const pillarItem = defineType({
  name: 'pillarItem',
  title: 'Pillar',
  type: 'object',
  fields: [
    defineField({name: 'title', type: 'string'}),
    defineField({name: 'bodyHtml', title: 'Body', type: 'text', rows: 4, description: htmlDescription}),
  ],
})

export const pillarsSection = defineType({
  name: 'pillarsSection',
  title: 'Pillars section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'bodyHtml', title: 'Body', type: 'text', rows: 4, description: htmlDescription}),
    defineField({name: 'items', type: 'array', of: [{type: 'pillarItem'}]}),
  ],
})

export const serviceItem = defineType({
  name: 'serviceItem',
  title: 'Service row',
  type: 'object',
  fields: [
    defineField({name: 'category', type: 'string'}),
    defineField({name: 'title', type: 'string'}),
    defineField({name: 'href', type: 'string'}),
    defineField({name: 'bodyHtml', title: 'Body', type: 'text', rows: 3, description: htmlDescription}),
  ],
  preview: {select: {title: 'title', subtitle: 'category'}},
})

export const servicesSection = defineType({
  name: 'servicesSection',
  title: 'Services section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'bodyHtml', title: 'Body', type: 'text', rows: 4, description: htmlDescription}),
    defineField({name: 'items', type: 'array', of: [{type: 'serviceItem'}]}),
  ],
})

export const teamMember = defineType({
  name: 'teamMember',
  title: 'Team member',
  type: 'object',
  fields: [
    defineField({name: 'name', type: 'string'}),
    defineField({name: 'title', type: 'string'}),
    defineField({name: 'photoLabel', type: 'string'}),
    defineField({name: 'image', type: 'contentImage'}),
    defineField({name: 'bioHtml', title: 'Bio', type: 'text', rows: 5, description: htmlDescription}),
  ],
})

export const teamSection = defineType({
  name: 'teamSection',
  title: 'Team section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'bodyHtml', title: 'Body', type: 'text', rows: 4, description: htmlDescription}),
    defineField({name: 'members', type: 'array', of: [{type: 'teamMember'}]}),
  ],
})

export const insetCard = defineType({
  name: 'insetCard',
  title: 'Inset card',
  type: 'object',
  fields: [
    defineField({name: 'title', type: 'string'}),
    defineField({name: 'subtitle', type: 'string'}),
    defineField({name: 'bodyHtml', title: 'Body HTML', type: 'text', rows: 3, description: htmlDescription}),
    defineField({name: 'listItems', title: 'List items', type: 'array', of: [{type: 'string'}]}),
  ],
})

export const insetCardsSection = defineType({
  name: 'insetCardsSection',
  title: 'Inset cards section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'eyebrow', type: 'string', description: htmlDescription}),
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'bodyHtml', title: 'Body', type: 'text', rows: 4, description: htmlDescription}),
    defineField({name: 'cards', type: 'array', of: [{type: 'insetCard'}]}),
  ],
})

export const timelineEntry = defineType({
  name: 'timelineEntry',
  title: 'Timeline entry',
  type: 'object',
  fields: [
    defineField({name: 'year', type: 'string'}),
    defineField({name: 'place', type: 'string'}),
    defineField({name: 'tag', type: 'string'}),
    defineField({name: 'bodyHtml', title: 'Body', type: 'text', rows: 3, description: htmlDescription}),
  ],
})

export const timelineSection = defineType({
  name: 'timelineSection',
  title: 'Timeline section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'items', type: 'array', of: [{type: 'timelineEntry'}]}),
  ],
})

export const principleItem = defineType({
  name: 'principleItem',
  title: 'Principle',
  type: 'object',
  fields: [
    defineField({name: 'number', type: 'string'}),
    defineField({name: 'title', type: 'string'}),
    defineField({name: 'bodyHtml', title: 'Body', type: 'text', rows: 4, description: htmlDescription}),
  ],
})

export const principlesSection = defineType({
  name: 'principlesSection',
  title: 'Principles section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'items', type: 'array', of: [{type: 'principleItem'}]}),
  ],
})

export const differenceItem = defineType({
  name: 'differenceItem',
  title: 'Difference card',
  type: 'object',
  fields: [
    defineField({name: 'category', type: 'string'}),
    defineField({name: 'title', type: 'string'}),
    defineField({name: 'bodyHtml', title: 'Body', type: 'text', rows: 5, description: htmlDescription}),
  ],
})

export const differenceSection = defineType({
  name: 'differenceSection',
  title: 'Difference section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'items', type: 'array', of: [{type: 'differenceItem'}]}),
  ],
})

export const caseItem = defineType({
  name: 'caseItem',
  title: 'Before/after case',
  type: 'object',
  fields: [
    defineField({name: 'caseLabel', type: 'string'}),
    defineField({name: 'height', type: 'string'}),
    defineField({name: 'before', type: 'contentImage'}),
    defineField({name: 'after', type: 'contentImage'}),
    defineField({name: 'composite', type: 'contentImage'}),
  ],
})

export const beforeAfterSection = defineType({
  name: 'beforeAfterSection',
  title: 'Before/after section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'eyebrow', type: 'string', description: htmlDescription}),
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'bodyHtml', title: 'Body', type: 'text', rows: 4, description: htmlDescription}),
    defineField({name: 'cases', type: 'array', of: [{type: 'caseItem'}]}),
  ],
})

export const topicItem = defineType({
  name: 'topicItem',
  title: 'Topic',
  type: 'object',
  fields: [
    defineField({name: 'title', type: 'string'}),
    defineField({
      name: 'bodyHtml',
      title: 'Body paragraphs',
      type: 'array',
      of: [defineArrayMember({type: 'text', rows: 3})],
      description: htmlDescription,
    }),
    defineField({name: 'listItems', type: 'array', of: [{type: 'string'}]}),
  ],
})

export const topicSection = defineType({
  name: 'topicSection',
  title: 'Topic section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'bodyHtml', title: 'Intro body', type: 'text', rows: 4, description: htmlDescription}),
    defineField({name: 'card', title: 'Frame topics in card', type: 'boolean'}),
    defineField({name: 'topics', type: 'array', of: [{type: 'topicItem'}]}),
    defineField({name: 'image', type: 'contentImage'}),
    defineField({name: 'imageLabel', type: 'string'}),
    defineField({
      name: 'callbox',
      type: 'object',
      fields: [
        defineField({name: 'italicLine', type: 'string'}),
        defineField({name: 'address', type: 'string', description: htmlDescription}),
        defineField({name: 'button', type: 'ctaButton'}),
      ],
    }),
  ],
})

export const textSection = defineType({
  name: 'textSection',
  title: 'Text section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'eyebrow', type: 'string'}),
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'bodyHtml', title: 'Body', type: 'text', rows: 5, description: htmlDescription}),
    defineField({
      name: 'quote',
      type: 'object',
      fields: [
        defineField({name: 'attribution', type: 'string'}),
        defineField({name: 'bodyHtml', title: 'Quote', type: 'text', rows: 4, description: htmlDescription}),
      ],
    }),
  ],
})

export const quoteSection = defineType({
  name: 'quoteSection',
  title: 'Quote section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'attribution', type: 'string'}),
    defineField({name: 'bodyHtml', title: 'Quote', type: 'text', rows: 4, description: htmlDescription}),
  ],
})

export const ctaSection = defineType({
  name: 'ctaSection',
  title: 'CTA section',
  type: 'object',
  fields: [
    ...sectionBase,
    defineField({name: 'headingHtml', title: 'Heading', type: 'text', rows: 2, description: htmlDescription}),
    defineField({name: 'eyebrow', type: 'string', description: htmlDescription}),
    defineField({name: 'bodyHtml', title: 'Body', type: 'text', rows: 4, description: htmlDescription}),
    defineField({name: 'button', type: 'ctaButton'}),
  ],
})
