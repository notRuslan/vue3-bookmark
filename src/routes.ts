import { createRouter, createWebHistory } from 'vue-router';
import TestComponent from '@/components/TestComponent.vue';
import TestComponent2 from '@/components/TestComponent2.vue';

export const router = createRouter({
  routes: [
    { path: '/', component: TestComponent },
    { path: '/new', component: TestComponent2 },
  ],
  history: createWebHistory(),
});
