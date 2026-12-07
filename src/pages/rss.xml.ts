import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArticleHref, getPublishedArticles } from '../lib/articles';
import { getPillar } from '../lib/pillars';
import { SITE } from '../lib/site';

export async function GET(context: APIContext) {
  const articles = await getPublishedArticles();

  return rss({
    title: SITE.name,
    description: SITE.defaultDescription,
    site: context.site ?? SITE.url,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
    },
    customData: `<language>pt-BR</language>`,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.publishedDate,
      link: getArticleHref(article),
      categories: [getPillar(article.data.pillar).name, ...article.data.tags],
    })),
  });
}
