import {defineField, defineType} from 'sanity'

export const bioLineType = defineType({
  name: 'bioLine',
  title: 'Bio line',
  type: 'object',
  fields: [
    defineField({
      name: 'text',
      title: 'Text',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Link URL',
      type: 'url',
      description: 'Optional. Leave empty for plain text.',
      validation: (rule) =>
        rule.uri({
          scheme: ['http', 'https', 'mailto', 'tel'],
        }),
    }),
  ],
  preview: {
    select: {
      title: 'text',
      subtitle: 'url',
    },
  },
})

export const bioEntryType = defineType({
  name: 'bioEntry',
  title: 'Bio entry',
  type: 'object',
  fields: [
    defineField({
      name: 'line1',
      title: 'Line 1',
      type: 'bioLine',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'line2',
      title: 'Line 2',
      type: 'bioLine',
    }),
    defineField({
      name: 'line3',
      title: 'Line 3',
      type: 'bioLine',
    }),
    defineField({
      name: 'line4',
      title: 'Line 4',
      type: 'bioLine',
    }),
  ],
  preview: {
    select: {
      line1: 'line1.text',
      line2: 'line2.text',
      line3: 'line3.text',
      line4: 'line4.text',
    },
    prepare({line1, line2, line3, line4}) {
      const lines = [line1, line2, line3, line4].filter(Boolean)

      return {
        title: line1 || 'Bio entry',
        subtitle: lines.slice(1).join(' / '),
      }
    },
  },
})

export const bioCategoryType = defineType({
  name: 'bioCategory',
  title: 'Bio category',
  type: 'object',
  fields: [
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      description: 'For example: Education, Occupation',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'items',
      title: 'Entries',
      type: 'array',
      of: [{type: 'bioEntry'}],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    select: {
      category: 'category',
      items: 'items',
    },
    prepare({category, items}) {
      const itemCount = Array.isArray(items) ? items.length : 0

      return {
        title: category,
        subtitle: `${itemCount} ${itemCount === 1 ? 'entry' : 'entries'}`,
      }
    },
  },
})

export const bioType = defineType({
  name: 'bio',
  title: 'Bio',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'imageDescription',
      title: 'Image description',
      type: 'string',
      description: 'Caption displayed below the image.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'born',
      title: 'Born',
      type: 'object',
      description: 'Shown first in the infobox. The age is calculated from the date of birth.',
      fields: [
        defineField({name: 'fullName', title: 'Full name', type: 'string'}),
        defineField({
          name: 'date',
          title: 'Date of birth',
          type: 'date',
          options: {dateFormat: 'MMMM D, YYYY'},
          validation: (rule) => rule.max(new Date().toISOString().slice(0, 10)),
        }),
        defineField({name: 'place', title: 'Place of birth', type: 'string'}),
      ],
    }),
    defineField({
      name: 'bioCategories',
      title: 'Bio categories',
      type: 'array',
      of: [{type: 'bioCategory'}],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'image',
    },
  },
})
