<script setup lang="ts">
import { useCategoryStore } from '@/stores/category.store.ts';
import { onMounted } from 'vue';
import ButtonItem from '@/components/ButtonItem.vue';
import IconPlus from '@/icons/IconPlus.vue';

const store = useCategoryStore();
onMounted(() => {
  store.fetchCategories();
});
</script>

<template>
  <ul class="category-list">
    <li class="list-item" v-for="item in store.categories" :key="item.id">
      <RouterLink active-class="active-link" :to="`/main/${item.alias}`"
        >{{ item.name }}
      </RouterLink>
    </li>
    <li>
      <ButtonItem @click="store.createCategory">
        <IconPlus />
      </ButtonItem>
    </li>
  </ul>
</template>

<style scoped>
.category-list {
  display: flex;
  flex-direction: column;
  gap: 34px;
  margin: 0;
  padding: 0;
}

.category-list li {
  list-style: none;
}

.list-item {
  list-style: none;
}

.list-item a {
  text-decoration: none;
  font-size: 14px;
  transition: all 0.5s;
  color: var(--color-fg);
}

.list-item a.active-link {
  font-size: 24px;
  font-weight: 700;
}

.list-item a:hover {
  font-size: 24px;
  font-weight: 700;
}
</style>
