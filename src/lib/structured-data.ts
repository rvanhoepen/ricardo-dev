import { site } from '@/data/site';

/** Absolute URL on this site. */
const absolute = (path: string, base: URL | string) => new URL(path, base).href;

/** The site's author, as schema.org `Person`. Shared by every page's structured data. */
export function person(base: URL | string) {
  return {
    '@type': 'Person',
    '@id': absolute('/#person', base),
    name: site.name,
    url: absolute('/', base),
    jobTitle: site.jobTitle,
    worksFor: { '@type': 'Organization', name: site.employer.name, url: site.employer.url },
    sameAs: site.socials.filter((social) => social.href.startsWith('http')).map((s) => s.href),
  };
}

interface PostDetails {
  title: string;
  description: string;
  url: URL;
  image: URL;
  datePublished: Date;
  dateModified?: Date;
  tags: string[];
}

/** A blog post, as schema.org `BlogPosting`. */
export function blogPosting(post: PostDetails, base: URL | string) {
  return {
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url: post.url.href,
    mainEntityOfPage: post.url.href,
    image: post.image.href,
    datePublished: post.datePublished.toISOString(),
    dateModified: (post.dateModified ?? post.datePublished).toISOString(),
    keywords: post.tags,
    inLanguage: 'en',
    author: { '@id': absolute('/#person', base) },
    publisher: { '@id': absolute('/#person', base) },
  };
}
