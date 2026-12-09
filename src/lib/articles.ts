import { getCollection, type CollectionEntry } from 'astro:content';
import type { PillarSlug } from './pillars';

export type ArticleEntry = CollectionEntry<'artigos'>;

/**
 * Extrai o slug limpo do artigo (ex.: "automacao/guia-alexa" -> "guia-alexa").
 */
export function getArticleSlug(entry: ArticleEntry): string {
  const parts = entry.slug.split('/');
  return parts[parts.length - 1];
}

/**
 * Retorna a URL canônica relativa no formato /artigos/[slug]/.
 */
export function getArticleHref(entry: ArticleEntry): string {
  return `/artigos/${getArticleSlug(entry)}/`;
}

/**
 * Retorna todos os artigos publicados ordenados pela data mais recente.
 */
export async function getPublishedArticles(): Promise<ArticleEntry[]> {
  const all = await getCollection('artigos', ({ data }) => !data.draft);
  return all.sort(
    (a, b) => b.data.publishedDate.getTime() - a.data.publishedDate.getTime(),
  );
}

/**
 * Retorna artigos publicados de um pilar específico.
 */
export async function getArticlesByPillar(pillar: PillarSlug): Promise<ArticleEntry[]> {
  const published = await getPublishedArticles();
  return published.filter((article) => article.data.pillar === pillar);
}

/**
 * Retorna artigos relacionados priorizando a mesma categoria e tags em comum.
 */
export async function getRelatedArticles(
  current: ArticleEntry,
  limit = 3,
): Promise<ArticleEntry[]> {
  const published = await getPublishedArticles();
  const candidates = published.filter((a) => a.id !== current.id);

  const samePillar = candidates.filter((a) => a.data.pillar === current.data.pillar);
  const currentTags = new Set(current.data.tags.map((t) => t.toLowerCase()));

  const scoredSamePillar = samePillar
    .map((entry) => {
      const overlap = entry.data.tags.filter((t) =>
        currentTags.has(t.toLowerCase()),
      ).length;
      return { entry, overlap };
    })
    .sort((a, b) => b.overlap - a.overlap);

  const selected = scoredSamePillar.map((item) => item.entry).slice(0, limit);

  if (selected.length < limit) {
    const others = candidates.filter(
      (a) => a.data.pillar !== current.data.pillar,
    );
    selected.push(...others.slice(0, limit - selected.length));
  }

  return selected;
}
