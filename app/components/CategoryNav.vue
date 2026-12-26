<template>
  <nav aria-label="Categories" class="category-nav">
    <a v-for="{ id, label } in results" :key="id" :href="`#${id}`" :data-category="id" class="category-link" @click="open(id)">{{ label }}</a>
  </nav>
</template>

<script setup>
const { results } = useEmojis();
const { open } = useOpenCategory();
</script>
