<script setup>
const model = defineModel();

defineProps({
  label: String,

  placeholder: String,

  type: {
    type: String,

    default: 'text',
  },

  error: String,
});
</script>

<template>
  <div class="space-y-2">
    <label class="text-sm font-medium text-slate-700">
      {{ label }}
    </label>

    <input
      v-model="model"
      :type="type"
      :placeholder="placeholder"
      class="w-full rounded-lg border border-slate-300 px-4 py-2 focus:ring-2 focus:ring-blue-600 outline-none"
    />

    <p v-if="error" class="text-sm text-red-600">
      {{ error }}
    </p>
  </div>
</template>
