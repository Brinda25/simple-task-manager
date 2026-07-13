<script setup>
defineOptions({
  inheritAttrs: false,
});

defineProps({
  variant: {
    type: String,
    default: 'primary',
  },
});
</script>

<template>
  <button
    v-bind="$attrs"
    class="inline-flex items-center justify-center rounded-lg p-2 transition hover:bg-slate-100"
  >
    <slot />
  </button>
</template>
