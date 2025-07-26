<script setup lang="ts">
import ProfileAvatar from '@/components/ProfileAvatar.vue';
import { onMounted } from 'vue';
import { useProfileStore } from '@/stores/profile.store.ts';
import TestProfile from '@/components/TestProfile.vue';

// const profile = ref<Profile>();
const store = useProfileStore();
// const { profile, fetchProfile } = useProfileStore(); // Does not work - loose reactivity

/*async function fetchProfile() {
  const data = await fetch(API_ROUTES.profile);
  // return data.json() as Promise<Profile>
  const res = (await data.json()) as Profile;
  store.profile = res;
  // profile.value = res;
}*/

onMounted(() => {
  store.fetchProfile();
});
</script>

<template>
  <div class="app">
    <nav class="nav">
      <ProfileAvatar v-if="store.profile" :name="store.profile.name" />
    </nav>
    <main>
      Content
      <TestProfile />
    </main>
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
