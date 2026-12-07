export const PILLAR_SLUGS = [
  'automacao',
  'pet',
  'garagem',
  'consertos',
  'utilidades',
] as const;

export type PillarSlug = (typeof PILLAR_SLUGS)[number];

export interface PillarMeta {
  slug: PillarSlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  icon: 'smart-home' | 'paw' | 'car' | 'wrench' | 'sparkles';
  badgeClass: string;
  iconBgClass: string;
}

export const PILLARS: Record<PillarSlug, PillarMeta> = {
  automacao: {
    slug: 'automacao',
    name: 'Automação & Casa Inteligente',
    shortName: 'Automação',
    tagline: 'Alexa, rotinas, iluminação, tomadas e segurança conectada.',
    description:
      'Guias práticos para automatizar sua casa no Brasil sem complicação: assistentes de voz, lâmpadas Wi-Fi, tomadas inteligentes, controles IR e rotinas que funcionam no dia a dia.',
    seoTitle: 'Automação Residencial e Casa Inteligente',
    seoDescription:
      'Reviews, comparativos e tutoriais práticos de Alexa, lâmpadas smart, tomadas Wi-Fi e automação residencial no Brasil.',
    icon: 'smart-home',
    badgeClass:
      'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/70 dark:text-teal-300 dark:border-teal-800',
    iconBgClass:
      'bg-teal-100 text-teal-700 dark:bg-teal-900/60 dark:text-teal-300',
  },
  pet: {
    slug: 'pet',
    name: 'Cuidados com Pets',
    shortName: 'Pets',
    tagline: 'Hidratação, alimentação automática, limpeza de pelos e bem-estar.',
    description:
      'Soluções inteligentes e práticas para manter cães e gatos saudáveis e a casa sempre limpa: bebedouros fonte, comedouros Wi-Fi, robôs aspiradores e câmeras pet.',
    seoTitle: 'Cuidados com Pets em Casa — Guias e Reviews',
    seoDescription:
      'Comparativos e guias de bebedouros automáticos, alimentadores Wi-Fi, câmeras pet e rotina limpa para casas com cães e gatos.',
    icon: 'paw',
    badgeClass:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800',
    iconBgClass:
      'bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300',
  },
  garagem: {
    slug: 'garagem',
    name: 'Garagem & Carro',
    shortName: 'Garagem',
    tagline: 'Organização, lavadoras, calibradores portáteis e manutenção básica.',
    description:
      'Tudo para equipar sua garagem e cuidar do carro em casa com praticidade: compressores portáteis, aspiradores automotivos, organizadores de parede e acessórios essenciais.',
    seoTitle: 'Garagem e Cuidados com o Carro em Casa',
    seoDescription:
      'Guias de compra e soluções práticas para organização de garagem, lavagem automotiva e acessórios indispensáveis para o carro.',
    icon: 'car',
    badgeClass:
      'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/70 dark:text-sky-300 dark:border-sky-800',
    iconBgClass:
      'bg-sky-100 text-sky-700 dark:bg-sky-900/60 dark:text-sky-300',
  },
  consertos: {
    slug: 'consertos',
    name: 'Pequenos Consertos',
    shortName: 'Consertos',
    tagline: 'Ferramentas certas, reparos rápidos, elétrica básica e faça você mesmo.',
    description:
      'Aprenda a resolver pequenos imprevistos domésticos com segurança e escolha as ferramentas que realmente valem a pena ter na caixa de casa.',
    seoTitle: 'Pequenos Consertos Domésticos e Ferramentas',
    seoDescription:
      'Tutoriais práticos de manutenção residencial e guias de ferramentas essenciais para pequenos consertos em casa.',
    icon: 'wrench',
    badgeClass:
      'bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-950/70 dark:text-orange-300 dark:border-orange-800',
    iconBgClass:
      'bg-orange-100 text-orange-700 dark:bg-orange-900/60 dark:text-orange-300',
  },
  utilidades: {
    slug: 'utilidades',
    name: 'Utilidades Domésticas',
    shortName: 'Utilidades',
    tagline: 'Cozinha prática, organização inteligente e itens que economizam tempo.',
    description:
      'Curadoria de utilidades domésticas duráveis e funcionais que simplificam a rotina da cozinha, lavanderia e organização da casa inteira.',
    seoTitle: 'Utilidades Domésticas e Organização Prática',
    seoDescription:
      'Reviews sinceros e listas de utilidades domésticas que realmente funcionam para cozinha, lavanderia e organização do lar.',
    icon: 'sparkles',
    badgeClass:
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800',
    iconBgClass:
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300',
  },
};

export const PILLAR_LIST: PillarMeta[] = PILLAR_SLUGS.map((slug) => PILLARS[slug]);

export function getPillar(slug: PillarSlug): PillarMeta {
  return PILLARS[slug];
}
