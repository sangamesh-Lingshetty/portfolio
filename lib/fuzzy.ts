/**
 * Fuzzy match for the command palette: a plain substring match, or every
 * query character appearing in order (so "nxt" finds "NextOffer").
 */
export function fuzzyMatch(query: string, text: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const t = text.toLowerCase();
  if (t.includes(q)) return true;
  const chars = q.replace(/\s+/g, "");
  let i = 0;
  for (const ch of t) {
    if (ch === chars[i]) i++;
    if (i === chars.length) return true;
  }
  return false;
}
