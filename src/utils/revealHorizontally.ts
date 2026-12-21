/**
 * Rola um contêiner horizontal apenas o necessário para que `child` fique
 * inteiramente visível, deixando `margin` pixels de folga na borda.
 *
 * Diferente de `Element.scrollIntoView`, mexe só no contêiner: a página
 * nunca rola junto. Se o filho já está à vista, nada muda.
 */
export function revealHorizontally(container: HTMLElement, child: HTMLElement, margin = 0): void {
  const containerBox = container.getBoundingClientRect();
  const childBox = child.getBoundingClientRect();

  if (childBox.left < containerBox.left) {
    container.scrollLeft -= containerBox.left - childBox.left + margin;
  } else if (childBox.right > containerBox.right) {
    container.scrollLeft += childBox.right - containerBox.right + margin;
  }
}
