import { createRouter } from 'vue-router';

import { createWebHistory } from 'vue-router';

import DashboardView from '@/views/DashboardView.vue';

const router = createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: '/',
      name: 'DashboardView',
      component: DashboardView,
    },
  ],
});

export default router;
