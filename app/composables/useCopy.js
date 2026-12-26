const SHOW_ERROR_FOR = 15000;
let timer;

export const useCopy = () => {
  const copied = useState('copied', () => null);
  const failed = useState('failed', () => false);
  const announcement = useState('announcement', () => '');

  const copy = async (char, name) => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(char);
      failed.value = false;
      copied.value = { char, name, id: Date.now() };
    } catch {
      failed.value = true;
    }
    announcement.value = '';
    await nextTick();
    announcement.value = failed.value ? `Couldn't copy ${name}` : `${name} copied`;
    clearTimeout(timer);
    if (failed.value) {
      timer = setTimeout(() => {
        failed.value = false;
      }, SHOW_ERROR_FOR);
    }
    return !failed.value;
  };

  return { copied, failed, announcement, copy };
};
