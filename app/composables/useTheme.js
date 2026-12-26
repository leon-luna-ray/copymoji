// The script in nuxt.config.js reads the same key before the page is drawn
const KEY = 'copymoji-theme';
const pageColors = { light: '#fbfaf5', dark: '#181716' };

export const useTheme = () => {
  const theme = useState('theme', () => 'system');

  const apply = () => {
    const root = document.documentElement;
    if (theme.value === 'system') delete root.dataset.theme;
    else root.dataset.theme = theme.value;
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      const system = meta.media.includes('dark') ? 'dark' : 'light';
      meta.content = pageColors[theme.value] ?? pageColors[system];
    });
  };

  const setTheme = (value) => {
    theme.value = value;
    apply();
    try {
      localStorage.setItem(KEY, value);
    } catch {}
  };

  const restoreTheme = () => {
    const saved = document.documentElement.dataset.theme;
    if (!pageColors[saved]) return;
    theme.value = saved;
    apply();
  };

  return { theme, setTheme, restoreTheme };
};
