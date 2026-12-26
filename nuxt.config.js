import tailwindcss from '@tailwindcss/vite';

const url = 'https://copymoji.rayluna.app/';
const title = 'CopyMoji | Find and copy any emoji';
const description = 'Search every emoji by name or mood, pick a skin tone and copy it to your clipboard with one click.';

export default defineNuxtConfig({
  compatibilityDate: '2026-12-25',
  css: ['~/assets/styles/main.css'],
  features: { inlineStyles: false },
  nitro: { preset: 'static' },
  vite: { plugins: [tailwindcss()] },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title,
      meta: [
        { name: 'description', content: description },
        { name: 'theme-color', content: '#fbfaf5', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#181716', media: '(prefers-color-scheme: dark)' },
        { name: 'apple-mobile-web-app-title', content: 'CopyMoji' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'CopyMoji' },
        { property: 'og:url', content: url },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:image', content: `${url}img/share.png` },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'CopyMoji: find and copy any emoji' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      script: [
        {
          innerHTML:
            "try{const t=localStorage.getItem('copymoji-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}",
        },
      ],
      link: [
        { rel: 'canonical', href: url },
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' },
        { rel: 'manifest', href: '/manifest.json' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Young+Serif&display=swap' },
      ],
    },
  },
});
