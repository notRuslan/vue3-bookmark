import { createRouter, createWebHistory } from 'vue-router';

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
        { path: '', component: () => import('./views/IndexView.vue'), name: 'main' },
        { path: ':alias', component: () => import('./views/CategoryView.vue') },
      ],
    },
  ],
  history: createWebHistory(),
});
