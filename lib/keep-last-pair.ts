/** Keep a heading or short line from ending on one word, without changing the words. */
export function keepLastPair(value: string): string {
  const at = value.lastIndexOf(" ");
  if (at < 1) return value;
  return value.slice(0, at) + "\u00A0" + value.slice(at + 1);
}
