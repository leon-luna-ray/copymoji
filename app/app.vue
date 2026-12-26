<template>
  <a href="#emojis" class="skip-link">Skip to emojis</a>
  <header class="site-header">
    <SiteTitle />
    <SearchBox />
    <EmojiPreview />
    <CategoryNav />
    <CopyDock />
  </header>
  <main id="emojis" tabindex="-1" class="site-main">
    <p v-if="!total" class="px-[1rem] lg:px-[2rem] py-[3rem] text-[1.125rem]">
      No emojis match. Try a feeling, like “happy”.
    </p>
    <EmojiSection v-for="category in results" :key="category.id" :category="category" />
  </main>
  <SiteFooter />
  <EmojiTooltip />
  <p role="status" class="sr-only">{{ announcement }}</p>
</template>

<script setup>
const { results, total, checkSupport } = useEmojis();
const { restoreTone } = useSkinTone();
const { restoreOpen } = useOpenCategory();
const { restoreTheme } = useTheme();
const { announcement } = useCopy();

onMounted(() => {
  restoreTheme();
  restoreTone();
  restoreOpen(results.value.map(({ id }) => id));
  checkSupport();
});
</script>
