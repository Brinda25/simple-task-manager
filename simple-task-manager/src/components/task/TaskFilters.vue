<script setup>
/**
 * --------------------------------------------------------------------
 * Status Filter
 * --------------------------------------------------------------------
 */

import { computed } from 'vue';

import { useTaskStore } from '@/stores/taskStore';

import { FILTER_OPTIONS } from '@/constants/task';

const taskStore = useTaskStore();

const selected = computed({
  get() {
    return taskStore.filters.status;
  },

  set(value) {
    taskStore.setStatusFilter(value);
  },
});

const filters = Object.values(FILTER_OPTIONS);
</script>

<template>
  <div class="flex gap-3 flex-wrap">
    <button
      v-for="filter in filters"
      :key="filter"
      @click="selected = filter"
      class="rounded-lg border px-4 py-2 transition"
      :class="selected === filter ? 'bg-blue-700 text-white' : 'bg-white hover:bg-slate-100'"
    >
      {{ filter }}
    </button>
  </div>
</template>
