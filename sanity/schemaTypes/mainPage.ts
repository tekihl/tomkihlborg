import {defineArrayMember, defineField, defineType} from 'sanity'

export const mainPageType = defineType({
  name: 'mainPage',
  title: 'Main page',
  type: 'document',
  fields: [
    defineField({
      name: 'articles',
      title: 'Sections',
      description:
        'Drag to reorder. Only articles (and the portfolio) listed here are shown on the main page.',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'article'}, {type: 'portfolio'}]})],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Main page'}),
  },
})
