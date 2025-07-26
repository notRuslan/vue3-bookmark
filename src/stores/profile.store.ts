import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Profile } from '@/interfaces/profile.interface.ts';
import { API_ROUTES } from '@/api.ts';

export const useProfileStore = defineStore('profile', () => {
  const profile = ref<Profile>();

  /*  watch(profile, () => {
    console.log(profile);
  });*/

  async function fetchProfile() {
    const data = await fetch(API_ROUTES.profile);
    // return data.json() as Promise<Profile>
    const res = (await data.json()) as Profile;
    // store.profile = res;
    profile.value = res;
  }

  return { profile, fetchProfile };
});
