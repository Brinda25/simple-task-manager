<script setup>
import { onMounted } from 'vue';
import { useTaskStore } from '@/stores/taskStore';
import AppHeader from '@/components/layout/AppHeader.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import ToastContainer from '@/components/common/ToastContainer.vue';
const taskStore = useTaskStore();

onMounted(() => {
  taskStore.loadTasks();
});
</script>

<template>
  <div class="min-h-screen flex flex-col bg-slate-50">
    <AppHeader />

    <main class="flex-1">
      <router-view />
      <ToastContainer />
    </main>

    <AppFooter />
  </div>
</template>
