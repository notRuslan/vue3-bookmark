<script setup lang="ts">
import { useRoute, onBeforeRouteUpdate } from 'vue-router';
import { useCategoryStore } from '@/stores/category.store.ts';
import type { Category } from '@/interfaces/category.interface.ts';
import { ref, watch } from 'vue';

const route = useRoute();
const state = useCategoryStore();
const category = ref<Category>();

watch(
  () => state.categories,
  () => {
    category.value = state.getCategoryByAlias(route.params.alias);
  },
);

// onBeforeRouteUpdate((to, from) => {
onBeforeRouteUpdate((to) => {
  category.value = state.getCategoryByAlias(to.params.alias);
});
</script>

<template>
  Category
  {{ route.params.alias }}
  {{ category?.name }}
</template>

<style scoped></style>
