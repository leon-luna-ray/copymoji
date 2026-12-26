<template>
  <footer class="site-footer">
    <p>&copy; {{ year }} <a href="https://www.rayluna.dev/" target="_blank" rel="noopener" class="underline underline-offset-4">rayluna.dev</a></p>
    <p>Emoji names by <a href="https://emojibase.dev/" target="_blank" rel="noopener" class="underline underline-offset-4">Emojibase</a></p>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear();
</script>
