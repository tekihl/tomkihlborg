import {defineArrayMember, defineField, defineType} from 'sanity'

export const mainPageType = defineType({
  name: 'mainPage',
  title: 'Main page',
  type: 'document',
  fields: [
    defineField({
      name: 'tagline',
      title: 'Text under the heading',
      type: 'string',
      description:
        'Optional. Small line under the heading, like "From Wikipedia, the free encyclopedia".',
    }),
    defineField({
      name: 'hatnote',
      title: 'Note at the top',
      type: 'simpleText',
      description:
        'Optional. Shown in italics above the intro and infobox, like "For other uses, see..." on Wikipedia.',
    }),
    defineField({
      name: 'articles',
      title: 'Sections',
      description:
        'Drag to reorder. Only articles (and the portfolio) listed here are shown on the main page.',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'article'}, {type: 'portfolio'}]})],
    }),
    defineField({
      name: 'sidebarArticle',
      title: 'Sidebar article',
      type: 'reference',
      to: [{type: 'article'}],
      description:
        'Optional. Its lists and subheadings are also shown in the sidebar, with the article title on top. Leave empty for no sidebar.',
    }),
  ],
  preview: {
    prepare: () => ({title: 'Main page'}),
  },
})
