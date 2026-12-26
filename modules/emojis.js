import { addTemplate, defineNuxtModule } from 'nuxt/kit';
import data from 'emojibase-data/en/data.json' with { type: 'json' };
import shortcodes from 'emojibase-data/en/shortcodes/iamcal.json' with { type: 'json' };

const categories = [
  { id: 'smileys', label: 'Smileys', group: 0 },
  { id: 'people', label: 'People', group: 1 },
  { id: 'animals', label: 'Animals', group: 3 },
  { id: 'food', label: 'Food', group: 4 },
  { id: 'travel', label: 'Travel', group: 5 },
  { id: 'activities', label: 'Activities', group: 6 },
  { id: 'objects', label: 'Objects', group: 7 },
  { id: 'symbols', label: 'Symbols', group: 8 },
  { id: 'flags', label: 'Flags', group: 9 },
];

const toneOf = ({ tone }) => (Array.isArray(tone) ? (tone.every((t) => t === tone[0]) ? tone[0] : 0) : tone);

const slim = ({ emoji, hexcode, label, tags = [], version, skins = [] }) => {
  const tones = [];
  skins.forEach((skin) => {
    const tone = toneOf(skin);
    if (tone) tones[tone - 1] = skin.emoji;
  });
  return {
    char: emoji,
    name: label,
    tags,
    version,
    codes: [shortcodes[hexcode] ?? []].flat(),
    ...(tones.length === 5 && { tones, tonesVersion: Math.max(...skins.map((skin) => skin.version)) }),
  };
};

export default defineNuxtModule({
  setup() {
    const list = categories.map(({ id, label, group }) => ({
      id,
      label,
      emojis: data
        .filter((emoji) => emoji.group === group)
        .sort((a, b) => a.order - b.order)
        .map(slim),
    }));

    addTemplate({
      filename: 'emojis.mjs',
      getContents: () => `export default ${JSON.stringify(list)};`,
    });
  },
});
