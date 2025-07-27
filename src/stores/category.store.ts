import { defineStore } from 'pinia';
import type { Category } from '@/interfaces/category.interface.ts';
import { ref } from 'vue';
import { API_ROUTES, http } from '@/api.ts';

export const useCategoryStore = defineStore('category', () => {
  const categories = ref<Category[]>([]);

  async function fetchCategories() {
    const { data } = await http.get<Category[]>(API_ROUTES.categories);
    categories.value = data;
  }

  async function createCategory() {
    const { data } = await http.post<Category>(API_ROUTES.categories, {
      name: 'New Category',
      alias: 'new',
    });
    categories.value.push(data);
  }

  return { categories, fetchCategories, createCategory };
});
