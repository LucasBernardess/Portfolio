import { highlightTerms } from '../../utils/highlightTerms';

interface HighlightedTextProps {
  readonly text: string;
  /** Radicais a destacar (ex.: "pesquis" destaca "pesquisa" e "pesquisador"). */
  readonly stems: readonly string[];
}

/** Texto com os termos buscados marcados com `<mark>`, como num resultado de busca. */
export function HighlightedText({ text, stems }: HighlightedTextProps) {
  return (
    <>
      {highlightTerms(text, stems).map((segment, index) =>
        segment.isMatch ? <mark key={index}>{segment.text}</mark> : segment.text,
      )}
    </>
  );
}
