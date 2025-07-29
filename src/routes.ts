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
        { path: '', component: () => import('./components/TestComponent.vue'), name: 'main' },
        { path: 'new', component: () => import('./components/TestComponent2.vue') },
      ],
    },
  ],
  history: createWebHistory(),
});
