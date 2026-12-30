# CopyMoji 👯‍♀️

[![Deploy to Cloudflare Pages](https://github.com/leon-luna-ray/copymoji/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/leon-luna-ray/copymoji/actions/workflows/deploy.yml)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Fcopymoji.rayluna.app&label=website)](https://copymoji.rayluna.app/)
[![Last commit](https://img.shields.io/github/last-commit/leon-luna-ray/copymoji/main)](https://github.com/leon-luna-ray/copymoji/commits/main)
[![Node version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fleon-luna-ray%2Fcopymoji%2Fmain%2Fpackage.json&query=%24.engines.node&label=node&color=339933)](./package.json)

Find any emoji and copy it to your clipboard with one click.

[🚀 https://copymoji.rayluna.app/](https://copymoji.rayluna.app/)

![CopyMoji](./docs/images/copymoji.png)

## Features

- **Every emoji:** 1,923 of them, up to Emoji 18, in nine color-coded categories. Any that your device can't draw yet are hidden.
- **Search:** filters as you type, by name, keyword or shortcode, so "lol" finds 😂. Press `/` to jump to the search box.
- **Names:** hover over an emoji, or move to it with the keyboard, to see its name, Unicode code points, shortcode and emoji version.
- **Copy:** click, tap or press Enter. The emoji you copied appears next to the title until you copy another or refresh the page.
- **Collapsible categories:** one is open at a time. Click a heading to open or close it.
- **Skin tones:** pick one for the whole list.
- **Keyboard:** Tab moves between categories, and the arrow keys move around inside one.
- **Light and dark:** follows your device's setting, or pick one yourself.

Your theme, skin tone and open category are saved in your browser's local storage.

## Setup

You need the Node version in `.nvmrc`. [Corepack](https://github.com/nodejs/corepack) provides pnpm.

```sh
nvm install
npm install -g corepack
corepack enable
pnpm install
pnpm dev
```

`pnpm build` writes the static site to `.output/public`, and `pnpm preview` serves it.

The emoji list comes from [Emojibase](https://emojibase.dev/). To add new emojis, update the `emojibase-data` package.

## Technologies

- Nuxt and Vue.js
- Vite
- Tailwind CSS
- Lenis
- Emojibase
- Cloudflare Pages
- GitHub Actions

## Links

- Live site: [https://copymoji.rayluna.app/](https://copymoji.rayluna.app/)
- Backup: [https://copymoji.pages.dev/](https://copymoji.pages.dev/)
- Repo: [https://github.com/leon-luna-ray/copymoji/](https://github.com/leon-luna-ray/copymoji/)

## Contact

Author: Ray Luna

- E-Mail: leon.luna.ray@gmail.com
- GitHub: [leon-luna-ray](https://github.com/leon-luna-ray/)
- Website: [https://www.rayluna.dev/](https://www.rayluna.dev/)
