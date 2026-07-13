<script setup>
/**
 * ------------------------------------------------------------
 * Generic Date Picker
 * ------------------------------------------------------------
 */

const model = defineModel();

defineProps({
  label: String,
  error: String,
});
</script>

<template>
  <div class="space-y-2">
    <label v-if="label" class="block text-sm font-semibold text-slate-700">
      {{ label }}
    </label>

    <input
      v-model="model"
      type="date"
      class="w-full rounded-lg border border-slate-300 px-4 py-2 focus:ring-2 focus:ring-blue-200 focus:border-blue-600 outline-none transition"
    />

    <p v-if="error" class="text-sm text-red-600">
      {{ error }}
    </p>
  </div>
</template>
