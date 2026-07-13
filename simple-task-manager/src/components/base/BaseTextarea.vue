<script setup>
/**
 * ------------------------------------------------------------
 * File: BaseTextarea.vue
 *
 * Description:
 * Reusable textarea component supporting labels,
 * validation and two-way binding.
 *
 * ------------------------------------------------------------
 */

const model = defineModel();

defineProps({
  label: {
    type: String,
    default: '',
  },

  placeholder: {
    type: String,
    default: '',
  },

  rows: {
    type: Number,
    default: 4,
  },

  error: {
    type: String,
    default: '',
  },
});
</script>

<template>
  <div class="space-y-2">
    <label v-if="label" class="block text-sm font-semibold text-slate-700">
      {{ label }}
    </label>

    <textarea
      v-model="model"
      :rows="rows"
      :placeholder="placeholder"
      class="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition resize-none"
    />

    <p v-if="error" class="text-sm text-red-600">
      {{ error }}
    </p>
  </div>
</template>
