import type {StructureResolver} from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Main page')
        .id('mainPage')
        .child(S.document().schemaType('mainPage').documentId('mainPage')),
      S.listItem()
        .title('Bio')
        .id('bio')
        .child(S.document().schemaType('bio').documentId('bio')),
      S.listItem()
        .title('Portfolio')
        .id('portfolio')
        .child(S.document().schemaType('portfolio').documentId('portfolio')),
      S.listItem()
        .title('Welcome card')
        .id('welcomeCard')
        .child(S.document().schemaType('welcomeCard').documentId('welcomeCard')),
      S.divider(),
      S.documentTypeListItem('article').title('Articles'),
      S.listItem()
        .title('Blog posts')
        .id('post')
        .schemaType('post')
        .child(
          S.list()
            .title('Blog')
            .items([
              S.listItem()
                .title('Blog page')
                .id('blogPage')
                .child(S.document().schemaType('blogPage').documentId('blogPage')),
              S.divider(),
              S.listItem()
                .title('Posts')
                .id('posts')
                .schemaType('post')
                .child(
                  S.documentTypeList('post')
                    .title('Posts')
                    .defaultOrdering([{field: 'publishedAt', direction: 'desc'}])
                ),
            ])
        ),
    ])
