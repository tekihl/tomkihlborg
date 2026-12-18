import {defineField, defineType} from 'sanity'

/** Settings for /blog. Exists once, like the main page. */
export const blogPageType = defineType({
  name: 'blogPage',
  title: 'Blog page',
  type: 'document',
  fields: [
    defineField({
      name: 'intro',
      title: 'Intro',
      type: 'richText',
      description: 'Optional. Shown above the list of posts, without a heading.',
    }),
  ],
  preview: {
    prepare: () => ({title: 'Blog page'}),
  },
})
