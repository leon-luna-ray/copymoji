export const useHover = () => {
  const preview = useState('preview', () => null);
  const tooltip = useState('tooltip', () => null);

  const show = (emoji, target, text = emoji.name) => {
    preview.value = emoji;
    tooltip.value = { text, target: markRaw(target) };
  };
  const hide = () => {
    tooltip.value = null;
  };

  return { preview, tooltip, show, hide };
};
