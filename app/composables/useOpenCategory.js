const KEY = 'copymoji-open';
const DURATION = 300;
let frame;
let timer;

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

// Sections above can close at the same time, so the target is measured again on every frame
const glideToTop = (element, done) => {
  cancelAnimationFrame(frame);
  const from = element.getBoundingClientRect().top;
  const to = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const start = performance.now();
  const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : DURATION;

  const step = (now) => {
    const progress = duration ? Math.min(Math.max(now - start, 0) / duration, 1) : 1;
    const top = from + (to - from) * easeInOut(progress);
    window.scrollBy({ top: element.getBoundingClientRect().top - top, behavior: 'instant' });
    // A little extra time lets the CSS transition finish
    if (now - start < duration + 50) frame = requestAnimationFrame(step);
    else done();
  };
  frame = requestAnimationFrame(step);
};

export const useOpenCategory = () => {
  const openId = useState('open-category', () => 'smileys');
  const animating = useState('animating', () => false);

  const open = (id) => {
    openId.value = id;
    try {
      localStorage.setItem(KEY, id);
    } catch {}
  };

  const toggle = (id, section) => {
    const isOpening = openId.value !== id;
    animating.value = true;
    open(isOpening ? id : '');
    const done = () => {
      animating.value = false;
    };
    clearTimeout(timer);
    if (isOpening) glideToTop(section, done);
    else timer = setTimeout(done, DURATION + 50);
  };

  const restoreOpen = (ids) => {
    let saved = location.hash.slice(1);
    try {
      if (!ids.includes(saved)) saved = localStorage.getItem(KEY);
    } catch {}
    if (saved === '' || ids.includes(saved)) openId.value = saved;
  };

  return { openId, animating, open, toggle, restoreOpen };
};
