<script setup lang="ts">
import { useRoute, onBeforeRouteUpdate } from 'vue-router';
import { useCategoryStore } from '@/stores/category.store.ts';
import { useBookmarkStore } from '@/stores/bookmark.store.ts';
import type { Category } from '@/interfaces/category.interface.ts';
import { onMounted, ref, watch } from 'vue';

const route = useRoute();
const categoryStore = useCategoryStore();
const bookmarkStore = useBookmarkStore();
const category = ref<Category>();

onMounted(() => {
  category.value = categoryStore.getCategoryByAlias(route.params.alias);
  if (category.value) {
    bookmarkStore.fetchBookmarks(category.value.id);
  }
});

watch(
  () => ({
    alias: route.params.alias,
    categories: categoryStore.categories,
  }),
  (data) => {
    category.value = categoryStore.getCategoryByAlias(data.alias);
    if (category.value) {
      bookmarkStore.fetchBookmarks(category.value.id);
    }
  },
);

// onBeforeRouteUpdate((to, from) => {
onBeforeRouteUpdate((to) => {
  category.value = categoryStore.getCategoryByAlias(to.params.alias);
});
</script>

<template>
  Category
  {{ route.params.alias }}
  {{ category?.name }}
  {{ bookmarkStore.bookmarks.length }}
</template>

<style scoped></style>
