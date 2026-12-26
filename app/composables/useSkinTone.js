const KEY = 'copymoji-skin-tone';

export const skinTones = [
  { char: '✋', name: 'Default' },
  { char: '✋🏻', name: 'Light' },
  { char: '✋🏼', name: 'Medium-light' },
  { char: '✋🏽', name: 'Medium' },
  { char: '✋🏾', name: 'Medium-dark' },
  { char: '✋🏿', name: 'Dark' },
];

export const useSkinTone = () => {
  const { tone } = useEmojis();

  const setTone = (value) => {
    tone.value = value;
    try {
      localStorage.setItem(KEY, value);
    } catch {}
  };

  const restoreTone = () => {
    try {
      const saved = Number(localStorage.getItem(KEY));
      if (skinTones[saved]) tone.value = saved;
    } catch {}
  };

  return { tone, setTone, restoreTone };
};
