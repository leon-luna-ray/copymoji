import categories from '#build/emojis.mjs';

// Older emojis are drawn everywhere, so only these need checking
const RECENT = 14;

const words = (text) =>
  text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

const index = new Map(
  categories.flatMap(({ emojis }) => emojis.map((emoji) => [emoji, words(`${emoji.name} ${emoji.tags.join(' ')} ${emoji.codes.join(' ')}`)])),
);

const createSupportCheck = () => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 32;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return null;
  context.font = '24px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
  context.textBaseline = 'top';

  const draw = (char, color) => {
    context.clearRect(0, 0, 32, 32);
    context.fillStyle = color;
    context.fillText(char, 0, 0);
    return context.getImageData(0, 0, 32, 32).data.join();
  };
  // A color emoji ignores the fill color. An empty box or plain glyph does not
  const isColor = (char) => draw(char, '#f00') === draw(char, '#00f');
  const width = context.measureText('😀').width;

  if (!isColor('😀') || isColor('A')) return null;
  return (char) => isColor(char) && context.measureText(char).width < width * 1.5;
};

export const unicodeOf = (char) =>
  [...char].map((part) => `U+${part.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`).join(' ');

export const useEmojis = () => {
  const query = useState('query', () => '');
  const tone = useState('tone', () => 0);
  const unsupported = useState('unsupported', () => []);

  const checkSupport = () => {
    const isSupported = createSupportCheck();
    if (!isSupported) return;
    const missing = [];
    categories.forEach(({ id, emojis }) => {
      if (id === 'flags') return;
      emojis.forEach(({ char, version, tones, tonesVersion }) => {
        if (version >= RECENT && !isSupported(char)) missing.push(char);
        if (tonesVersion >= RECENT && !isSupported(tones[0])) missing.push(tones[0]);
      });
    });
    unsupported.value = missing;
  };

  const charOf = (emoji) => {
    if (!tone.value || !emoji.tones || unsupported.value.includes(emoji.tones[0])) return emoji.char;
    return emoji.tones[tone.value - 1];
  };

  const results = computed(() => {
    const text = query.value.trim();
    const terms = words(text);
    const matches = (emoji) => {
      if (unsupported.value.includes(emoji.char)) return false;
      if (!text) return true;
      if (emoji.char === text || emoji.tones?.includes(text)) return true;
      return terms.length > 0 && terms.every((term) => index.get(emoji).some((word) => word.startsWith(term)));
    };
    return categories
      .map((category) => ({ ...category, emojis: category.emojis.filter(matches) }))
      .filter(({ emojis }) => emojis.length);
  });

  const total = computed(() => results.value.reduce((sum, { emojis }) => sum + emojis.length, 0));

  return { query, tone, results, total, charOf, checkSupport };
};
