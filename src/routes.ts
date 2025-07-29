import { createRouter, createWebHistory } from 'vue-router';
import AuthView from '@/views/AuthView.vue';
import MainView from '@/views/MainView.vue';
import TestComponent from '@/components/TestComponent.vue';
import TestComponent2 from '@/components/TestComponent2.vue';

export const router = createRouter({
  routes: [
    {
      path: '/',
      component: () => import('./views/AuthView.vue'),
    },
    {
      path: '/main',
      component: () => import('./views/MainView.vue'),
      // name: 'main',
      children: [
        { path: '', component: TestComponent, name: 'main' },
        { path: 'new', component: TestComponent2 },
      ],
    },
  ],
  history: createWebHistory(),
});
