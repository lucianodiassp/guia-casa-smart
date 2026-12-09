import { SITE } from './site';

export type AffiliateStore = 'amazon' | 'mercadolivre' | 'shopee' | 'magalu' | 'outro';

export interface StoreConfig {
  id: AffiliateStore;
  name: string;
  defaultCta: string;
  buttonClass: string;
  badgeClass: string;
}

export const STORE_CONFIG: Record<AffiliateStore, StoreConfig> = {
  amazon: {
    id: 'amazon',
    name: 'Amazon',
    defaultCta: 'Ver preço na Amazon',
    buttonClass:
      'bg-amber-500 hover:bg-amber-600 text-slate-950 border-amber-600/20 shadow-sm focus-visible:ring-amber-500',
    badgeClass:
      'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300',
  },
  mercadolivre: {
    id: 'mercadolivre',
    name: 'Mercado Livre',
    defaultCta: 'Ver no Mercado Livre',
    buttonClass:
      'bg-yellow-400 hover:bg-yellow-500 text-slate-950 border-yellow-500/30 shadow-sm focus-visible:ring-yellow-500',
    badgeClass:
      'bg-yellow-100 text-yellow-900 dark:bg-yellow-950 dark:text-yellow-200',
  },
  shopee: {
    id: 'shopee',
    name: 'Shopee',
    defaultCta: 'Ver na Shopee',
    buttonClass:
      'bg-orange-600 hover:bg-orange-700 text-white border-orange-700/20 shadow-sm focus-visible:ring-orange-500',
    badgeClass:
      'bg-orange-100 text-orange-900 dark:bg-orange-950 dark:text-orange-300',
  },
  magalu: {
    id: 'magalu',
    name: 'Magalu',
    defaultCta: 'Ver no Magalu',
    buttonClass:
      'bg-sky-600 hover:bg-sky-700 text-white border-sky-700/20 shadow-sm focus-visible:ring-sky-500',
    badgeClass:
      'bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-300',
  },
  outro: {
    id: 'outro',
    name: 'Loja Parceira',
    defaultCta: 'Conferir oferta',
    buttonClass:
      'bg-teal-700 hover:bg-teal-800 text-white border-teal-800/20 shadow-sm focus-visible:ring-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500',
    badgeClass:
      'bg-teal-100 text-teal-900 dark:bg-teal-950 dark:text-teal-300',
  },
};

export function formatDatePtBR(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatShortDatePtBR(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function buildCanonicalUrl(pathname: string): string {
  if (pathname === '/' || pathname === '') {
    return `${SITE.url}/`;
  }
  const hasFileExtension = /\.[a-z0-9]+$/i.test(pathname);
  const normalized = hasFileExtension
    ? pathname
    : pathname.endsWith('/')
      ? pathname
      : `${pathname}/`;
  return new URL(normalized, SITE.url).toString();
}

export function getArticleUrl(slug: string): string {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '').split('/').pop() ?? slug;
  return `/artigos/${cleanSlug}/`;
}

export function getCategoryUrl(pillar: string): string {
  return `/categoria/${pillar}/`;
}
