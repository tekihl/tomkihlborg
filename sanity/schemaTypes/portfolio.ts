import {defineArrayMember, defineField, defineType} from 'sanity'

const tagList = (name: string, title: string, description: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [defineArrayMember({type: 'string'})],
    description,
    options: {layout: 'tags'},
  })

/** One project, shown as a collapsible row. */
export const portfolioItemType = defineType({
  name: 'portfolioItem',
  title: 'Portfolio item',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'year', title: 'Year', type: 'string'}),
    defineField({
      name: 'url',
      title: 'Website link',
      type: 'url',
      description: 'Optional. Clicking the image opens this address, e.g. https://example.com',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'simpleText',
    }),
    tagList(
      'technicalSpecs',
      'Technical specs',
      'Type a spec and press Enter, e.g. Next.js, Sanity. Shown separated by dots.'
    ),
    tagList('design', 'Design', 'Type an entry and press Enter. Shown separated by dots.'),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Alt text', type: 'string'})],
    }),
  ],
  preview: {
    select: {title: 'title', year: 'year', media: 'image'},
    prepare: ({title, year, media}) => ({title, subtitle: year, media}),
  },
})

export const portfolioType = defineType({
  name: 'portfolio',
  title: 'Portfolio',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Used in the Studio and when linking to the portfolio from an article.',
      initialValue: 'Portfolio',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Intro',
      type: 'richText',
      description: 'Optional. Shown above the projects on /portfolio, without a heading.',
    }),
    defineField({
      name: 'items',
      title: 'Items',
      description: 'Drag to reorder.',
      type: 'array',
      of: [defineArrayMember({type: 'portfolioItem'})],
    }),
  ],
  preview: {
    select: {title: 'title'},
    prepare: ({title}) => ({title: title || 'Portfolio', subtitle: 'Portfolio'}),
  },
})
