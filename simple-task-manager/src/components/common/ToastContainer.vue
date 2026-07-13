<script setup>
import { storeToRefs } from 'pinia';

import BaseToast from './BaseToast.vue';

import { useToastStore } from '@/stores/toastStore';

const toastStore = useToastStore();

const { toasts } = storeToRefs(toastStore);
</script>

<template>
  <div class="fixed top-5 right-5 z-[999] space-y-3">
    <TransitionGroup name="toast" tag="div">
      <BaseToast v-for="toast in toasts" :key="toast.id" :toast="toast" />
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.35s;
}

.toast-enter-from {
  opacity: 0;

  transform: translateX(80px);
}

.toast-leave-to {
  opacity: 0;

  transform: translateX(80px);
}
</style>
