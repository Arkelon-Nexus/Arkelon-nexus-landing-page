/** Delay for item `index` in a grid of `columns`, so each row ripples left to right. */
export function staggerDelay(index: number, columns = 3, step = 0.1): number {
  return (index % columns) * step;
}

/** Alternates entrance sides for items laid out in two columns. */
export function alternatingSide(index: number): 'left' | 'right' {
  return index % 2 === 0 ? 'left' : 'right';
}
