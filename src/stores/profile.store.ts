import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import type { Profile } from '@/interfaces/profile.interface.ts';

export const useProfileStore = defineStore('profile', () => {
  const profile = ref<Profile>();
  
  watch(profile, () => {
    console.log(profile);
  });

  return { profile };
});
