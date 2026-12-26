import Lenis from 'lenis';

// Higher lerp means less smoothing. Lenis turns itself off for reduced motion
export default defineNuxtPlugin(() => {
  new Lenis({ autoRaf: true, lerp: 0.2, allowNestedScroll: true });
});
