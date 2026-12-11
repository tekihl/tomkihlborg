import {defineField, defineType} from 'sanity'

/** The card that flies in from the side when the site loads. */
export const welcomeCardType = defineType({
  name: 'welcomeCard',
  title: 'Welcome card',
  type: 'document',
  fields: [
    defineField({
      name: 'enabled',
      title: 'Show the card on the site',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Shown in the red bar at the top.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'message',
      title: 'Message',
      type: 'string',
      description: 'Optional. Shown next to the info icon.',
    }),
    defineField({
      name: 'animation',
      title: 'Animation',
      type: 'image',
      description:
        'Animated WebP or GIF (a still image also works). The original file is used as it is, so keep it under about 1 MB.',
      options: {accept: 'image/webp,image/gif,image/png,image/jpeg'},
      fields: [defineField({name: 'alt', title: 'Alt text', type: 'string'})],
    }),
    defineField({
      name: 'buttonLabel',
      title: 'Button text',
      type: 'string',
    }),
    defineField({
      name: 'buttonUrl',
      title: 'Button link',
      type: 'url',
      description:
        'A web address (https://...) or an email link (mailto:name@example.com). The button is hidden if the text or link is empty.',
      validation: (rule) => rule.uri({scheme: ['http', 'https', 'mailto', 'tel']}),
    }),
  ],
  preview: {
    select: {title: 'title', media: 'animation'},
    prepare: ({title, media}) => ({title: title || 'Welcome card', subtitle: 'Welcome card', media}),
  },
})
