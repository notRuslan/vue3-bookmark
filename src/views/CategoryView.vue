<script setup lang="ts">
import { useRoute } from 'vue-router';
import { useCategoryStore } from '@/stores/category.store.ts';
import type { Category } from '@/interfaces/category.interface.ts';
import { ref, watch } from 'vue';

const route = useRoute();
const state = useCategoryStore();
const category = ref<Category>();

watch(
  () => ({
    alias: route.params.alias,
    categories: state.categories,
  }),
  (data) => {
    category.value = state.getCategoryByAlias(data.alias);
  },
);

// console.log(state.getCategoryByAlias(route.params.alias));
</script>

<template>
  Category
  {{ route.params.alias }}
  {{ category?.name }}
</template>

<style scoped></style>
