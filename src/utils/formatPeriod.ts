import type { Locale, YearMonth } from '../types/content';

/** Formato regional usado em cada idioma. */
const INTL_LOCALE: Record<Locale, string> = { pt: 'pt-BR', en: 'en-US' };

/**
 * Formata `AAAA-MM` como mês abreviado e ano, ex.: "ago. 2025" ou "Aug 2025".
 * Usa UTC para que o fuso horário do visitante não mude o mês exibido.
 */
export function formatYearMonth(value: YearMonth, locale: Locale): string {
  const [year, month] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year ?? 0, (month ?? 1) - 1, 1));

  const parts = new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).formatToParts(date);

  // Monta só "mês ano", descartando conectivos como o "de" do português.
  const monthText = parts.find((part) => part.type === 'month')?.value ?? '';
  const yearText = parts.find((part) => part.type === 'year')?.value ?? '';
  return `${monthText} ${yearText}`;
}

/**
 * Formata um período, ex.: "nov. 2024 – ago. 2025".
 * Sem data final, usa o rótulo de "atual" recebido.
 */
export function formatPeriod(
  start: YearMonth,
  end: YearMonth | undefined,
  locale: Locale,
  presentLabel: string,
): string {
  const endText = end ? formatYearMonth(end, locale) : presentLabel;
  return `${formatYearMonth(start, locale)} – ${endText}`;
}
