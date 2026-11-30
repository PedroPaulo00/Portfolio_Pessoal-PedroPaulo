/**
 * Idioma do site: a escolha salva do visitante ou, na primeira visita, o idioma
 * do navegador (português para pt-*, inglês para os demais).
 */
import { readStorage, writeStorage } from '../lib/storage';
import type { Locale } from '../types/portfolio';

const LOCALE_KEY = 'portfolio-aero:lang';

/** Formatação de datas e números (Intl). */
export const intlLocale: Record<Locale, string> = { pt: 'pt-BR', en: 'en-US' };

export function getLocale(): Locale {
  // Sem escolha salva (ou armazenamento bloqueado): segue pelo idioma do navegador.
  const stored = readStorage(LOCALE_KEY);
  if (stored === 'pt' || stored === 'en') return stored;
  const preferred = navigator.languages?.[0] ?? navigator.language ?? 'pt';
  return preferred.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export function applyLocale(locale: Locale, persist = false): void {
  document.documentElement.lang = intlLocale[locale];
  if (!persist) return;
  writeStorage(LOCALE_KEY, locale);
}
