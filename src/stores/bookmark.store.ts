import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Bookmark } from '@/interfaces/bookmarks.interface.ts';
import { API_ROUTES, http } from '@/api.ts';

export const useBookmarkStore = defineStore('bookmarks', () => {
  const bookmarks = ref<Bookmark[]>([]);

  async function fetchBookmarks(categoryId: number) {
    const { data } = await http.get<Bookmark[]>(API_ROUTES.bookmarks(categoryId));
    bookmarks.value = data;
  }

  return { bookmarks, fetchBookmarks };
});
