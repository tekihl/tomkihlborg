// Querying with "sanityFetch" will keep content automatically updated
// Before using it, import and render "<SanityLive />" in your layout, see
// https://github.com/sanity-io/next-sanity#live-content-api for more information.
import { defineLive } from "next-sanity/live";
import { client } from './client'

export const { sanityFetch, SanityLive } = defineLive({
  client,
  // <SanityLive /> only refreshes the site if someone has it open when content is published.
  // This also refreshes content (and the age in the infobox) at most once a minute on visits.
  fetchOptions: { revalidate: 60 },
});
