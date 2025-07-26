import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Profile } from '@/interfaces/profile.interface.ts';

export const useProfileStore = defineStore('profile', () => {
  const profile = ref<Profile>();
  return { profile };
});
