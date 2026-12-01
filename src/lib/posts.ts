import { getCollection } from "astro:content";

export function getPublishedPosts() {
  return getCollection('blog', ({ data }) => {
    if (import.meta.env.PROD) {
      return data.draft !== true;
    }
    return true;
  });
}
