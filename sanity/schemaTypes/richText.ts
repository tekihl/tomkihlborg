import {defineArrayMember, defineField, defineType, type UrlRule} from 'sanity'

const urlValidation = (rule: UrlRule) =>
  rule.uri({scheme: ['http', 'https', 'mailto', 'tel'], allowRelative: true})

/** Image placed inside article text, Wikipedia-thumbnail style by default. */
export const articleImageType = defineType({
  name: 'articleImage',
  title: 'Image',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Describes the image for screen readers.',
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
    }),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      options: {
        list: [
          {title: 'Thumbnail, right', value: 'right'},
          {title: 'Thumbnail, left', value: 'left'},
          {title: 'Full width', value: 'full'},
        ],
        layout: 'radio',
      },
      initialValue: 'right',
    }),
  ],
  preview: {
    select: {title: 'caption', subtitle: 'layout', media: 'image'},
    prepare: ({title, subtitle, media}) => ({
      title: title || 'Image',
      subtitle: subtitle ? `Layout: ${subtitle}` : undefined,
      media,
    }),
  },
})

const decorators = [
  {title: 'Bold', value: 'strong'},
  {title: 'Italic', value: 'em'},
]

/** The rich text editor shared by all articles. */
export const richTextType = defineType({
  name: 'richText',
  title: 'Rich text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'Subheading', value: 'h3'},
      ],
      lists: [
        {title: 'Bullet', value: 'bullet'},
        {title: 'Numbered', value: 'number'},
      ],
      marks: {
        decorators,
        annotations: [
          defineArrayMember({
            name: 'link',
            title: 'External link',
            type: 'object',
            fields: [
              defineField({
                name: 'href',
                title: 'URL',
                type: 'url',
                validation: urlValidation,
              }),
            ],
          }),
          defineArrayMember({
            name: 'internalLink',
            title: 'Link to section',
            type: 'object',
            fields: [
              defineField({
                name: 'reference',
                title: 'Section',
                type: 'reference',
                to: [{type: 'article'}, {type: 'portfolio'}],
              }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({type: 'articleImage'}),
  ],
})

/** Paragraphs with bold, italic and links only. Used for portfolio descriptions and the main page note. */
export const simpleTextType = defineType({
  name: 'simpleText',
  title: 'Simple text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [{title: 'Normal', value: 'normal'}],
      lists: [],
      marks: {
        decorators,
        annotations: [
          defineArrayMember({
            name: 'link',
            title: 'External link',
            type: 'object',
            fields: [
              defineField({name: 'href', title: 'URL', type: 'url', validation: urlValidation}),
            ],
          }),
        ],
      },
    }),
  ],
})
