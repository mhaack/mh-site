const fold = (text) =>
  String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[‘’]/g, "'");

/** Adds the folded fields used for matching. */
export const prepare = (entries) =>
  entries.map((entry) => ({
    ...entry,
    fields: [
      [fold(entry.title), 10],
      [fold((entry.tags || []).join(' ')), 6],
      [fold((entry.headings || []).map(([, text]) => text).join(' ')), 4],
      [fold(entry.description), 3],
    ],
  }));

const scoreWord = (haystack, word) => {
  const at = haystack.indexOf(word);
  if (at === -1) return 0;
  return at === 0 || /[^\p{L}\p{N}]/u.test(haystack[at - 1]) ? 1 : 0.4;
};

/** Every word has to match somewhere. Best match first, newest first on a tie. */
export const query = (entries, input, limit = 8) => {
  const words = fold(input).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return entries
    .map((entry) => {
      let score = 0;
      for (const word of words) {
        const best = entry.fields.reduce((sum, [text, weight]) => sum + scoreWord(text, word) * weight, 0);
        if (!best) return null;
        score += best;
      }
      const heading = (entry.headings || []).find(([, text]) => words.every((word) => fold(text).includes(word)));
      return { entry, score, heading };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || (b.entry.sort || '').localeCompare(a.entry.sort || ''))
    .slice(0, limit);
};
