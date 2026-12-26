/**
 * Blog index: the metadata for every article. The article itself lives in
 * src/pages/blog/<slug>.astro. See README.md -> "Adding a blog post".
 */
import type { ArtName } from './art';

export interface Post {
  slug: string;
  title: string;
  /** Shorter title for search results. Keep under ~45 characters. */
  seoTitle: string;
  /** Between 120 and 158 characters. */
  metaDescription: string;
  /** One or two sentences, shown on /blog/ and under the headline. */
  summary: string;
  topics: string[];
  art: ArtName;
  /** ISO dates. */
  published: string;
  updated?: string;
}

export interface Source {
  by: string;
  title: string;
  /** Left out for help pages, which show no date. */
  date?: string;
  url: string;
  /** Which part of the article it supports, and a second part if any. */
  group: number;
  also?: number;
}

/** Newest first. */
export const posts: Post[] = [
  {
    slug: 'ai-search-predictions-2027',
    title: 'Six predictions for AI search and marketing in 2027',
    seoTitle: 'AI Search Predictions for 2027: SEO and AEO',
    metaDescription:
      'Six predictions for SEO, AEO and marketing in 2027, each with the evidence behind it, how sure I am, and what would prove me wrong.',
    summary:
      'What I think changes for SEO, AEO and marketing next year. Each prediction says how sure I am and what would prove me wrong.',
    topics: ['AI search', 'SEO', 'AEO', 'Marketing measurement'],
    art: 'forecast',
    published: '2026-12-26',
  },
];

export function getPost(slug: string): Post {
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error(`No post with slug "${slug}" in src/data/posts.ts`);
  return post;
}

export const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
