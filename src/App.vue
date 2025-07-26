<script setup lang="ts">
import ProfileAvatar from '@/components/ProfileAvatar.vue';
import { onMounted, ref } from 'vue';
import { API_ROUTES } from '@/api.ts';
import type { Profile } from '@/interfaces/profile.interface.ts';

const profile = ref<Profile>();

async function fetchProfile() {
  const data = await fetch(API_ROUTES.profile);
  // return data.json() as Promise<Profile>
  const res = (await data.json()) as Profile;
  profile.value = res;
}

onMounted(() => {
  fetchProfile();
});
</script>

<template>
  <div class="app">
    <nav class="nav">
      <ProfileAvatar v-if="profile" :name="profile.name" />
    </nav>
    <main>Content</main>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  min-height: calc(100vh - 140px);
  gap: 200px;
  max-width: 1450px;
  margin: 140px auto 0 auto;
}

.nav {
  min-width: 400px;
}
</style>
