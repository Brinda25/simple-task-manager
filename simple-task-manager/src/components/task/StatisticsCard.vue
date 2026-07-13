<script setup>
/**
 * -----------------------------------------------------------------------------
 * File: StatisticsCard.vue
 *
 * Generic statistics card.
 *
 * Used by Dashboard.
 *
 * -----------------------------------------------------------------------------
 */

defineProps({
  title: {
    type: String,

    required: true,
  },

  value: {
    type: [String, Number],

    default: 0,
  },

  icon: {
    type: String,

    default: '📋',
  },

  color: {
    type: String,

    default: 'blue',
  },
});

const colorClasses = {
  blue: 'bg-blue-50 text-blue-700',

  emerald: 'bg-emerald-50 text-emerald-700',

  amber: 'bg-amber-50 text-amber-700',

  red: 'bg-red-50 text-red-700',
};
</script>

<template>
  <div class="rounded-xl border border-slate-200 bg-white shadow-sm p-6 transition hover:shadow-md">
    <div class="flex justify-between">
      <div>
        <p class="text-sm font-medium text-slate-500">
          {{ title }}
        </p>

        <h2 class="mt-3 text-4xl font-bold">
          {{ value }}
        </h2>
      </div>

      <div
        class="flex h-14 w-14 items-center justify-center rounded-full text-2xl"
        :class="colorClasses[color]"
      >
        {{ icon }}
      </div>
    </div>
  </div>
</template>
