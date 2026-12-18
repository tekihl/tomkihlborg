import {defineField, defineType} from 'sanity'

/** A blog post, shown at /blog/<slug> and listed on /blog. */
export const postType = defineType({
  name: 'post',
  title: 'Blog post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Web address',
      type: 'slug',
      description: 'The end of the post\'s address, e.g. my-first-post. Click "Generate" to make it from the title.',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published date',
      type: 'datetime',
      description: 'Shown on the post. Posts are listed newest first.',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Summary',
      type: 'text',
      rows: 3,
      description:
        'Optional. A sentence or two used by search engines and in link previews when the post is shared. Not shown on the page.',
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'richText',
      validation: (rule) => rule.required().min(1),
    }),
  ],
  orderings: [
    {
      title: 'Newest first',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {title: 'title', date: 'publishedAt'},
    prepare: ({title, date}) => ({
      title: title || 'Untitled post',
      subtitle: date ? new Date(date).toLocaleDateString('en-GB') : 'No date',
    }),
  },
})
