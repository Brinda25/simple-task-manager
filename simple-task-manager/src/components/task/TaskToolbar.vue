<script setup>
import TaskSearch from './TaskSearch.vue';

import TaskFilters from './TaskFilters.vue';

import BaseButton from '@/components/base/BaseButton.vue';

const emit = defineEmits(['create']);
</script>

<template>
  <div
    class="flex flex-col gap-6 rounded-xl border bg-white p-6 shadow-sm lg:flex-row lg:items-end lg:justify-between"
  >
    <div class="space-y-4">
      <TaskSearch />

      <TaskFilters />
    </div>

    <BaseButton @click="emit('create')"> + New Task </BaseButton>
  </div>
</template>
