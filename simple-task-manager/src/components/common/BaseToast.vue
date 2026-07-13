<script setup>
import { computed } from 'vue';

const props = defineProps({
  toast: Object,
});

const styles = computed(() => {
  return {
    success: 'bg-emerald-600',

    error: 'bg-red-600',

    warning: 'bg-amber-500',

    info: 'bg-blue-600',
  }[props.toast.type];
});
</script>

<template>
  <div class="w-96 rounded-xl px-5 py-4 shadow-2xl text-white" :class="styles">
    <h3 class="font-semibold">
      {{ toast.title }}
    </h3>

    <p class="mt-2 text-sm">
      {{ toast.message }}
    </p>
  </div>
</template>
