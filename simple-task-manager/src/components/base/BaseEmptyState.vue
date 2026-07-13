<script setup>
/**
 * ------------------------------------------------------------
 * Empty State Component
 * ------------------------------------------------------------
 */

defineProps({
  title: {
    type: String,

    default: 'Nothing Found',
  },

  description: {
    type: String,

    default: 'No data available.',
  },
});
</script>

<template>
  <div class="rounded-xl border-2 border-dashed border-slate-300 bg-white p-12 text-center">
    <div class="text-6xl">📋</div>

    <h2 class="mt-4 text-xl font-semibold">
      {{ title }}
    </h2>

    <p class="mt-2 text-slate-500">
      {{ description }}
    </p>

    <div class="mt-6">
      <slot />
    </div>
  </div>
</template>
