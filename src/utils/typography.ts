// Polish typesetting keeps a one-letter word (a, i, o, u, w, z) off the
// end of a line, and a number on the same line as its unit.
export function polishText(text: string): string {
  return text
    .replace(/(?<=^|[\s(])([aiouwzAIOUWZ])\s+/g, '$1\u00A0')
    .replace(/(\d)\s?(kg|dag|g|ml|l)(?!\p{L})/gu, '$1\u00A0$2');
}
