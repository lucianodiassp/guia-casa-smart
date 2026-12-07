const WORDS_PER_MINUTE = 200;

export interface ReadingTimeResult {
  minutes: number;
  words: number;
  label: string;
}

/**
 * Calcula o tempo estimado de leitura de um conteúdo Markdown/MDX em português.
 */
export function calculateReadingTime(
  rawContent: string,
  overrideMinutes?: number,
): ReadingTimeResult {
  const cleaned = rawContent
    .replace(/^---[\s\S]*?---/, '') // remove frontmatter se houver
    .replace(/^import\s.+$/gm, '') // remove imports MDX
    .replace(/^export\s.+$/gm, '') // remove exports MDX
    .replace(/```[\s\S]*?```/g, ' ') // remove blocos de código extensos
    .replace(/<[^>]+>/g, ' ') // remove tags JSX/HTML
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // preserva apenas texto de links
    .replace(/[#*_`>~|-]/g, ' ') // remove pontuação markdown
    .replace(/\s+/g, ' ')
    .trim();

  const words = cleaned ? cleaned.split(' ').length : 0;
  const computedMinutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
  const minutes = overrideMinutes ?? computedMinutes;

  return {
    minutes,
    words,
    label: `${minutes} min de leitura`,
  };
}
