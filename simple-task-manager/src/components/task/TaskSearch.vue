<script setup>
/**
 * --------------------------------------------------------------------
 * Task Search
 * --------------------------------------------------------------------
 */

import { computed } from 'vue';

import { useTaskStore } from '@/stores/taskStore';

import BaseInput from '@/components/base/BaseInput.vue';

const taskStore = useTaskStore();

const keyword = computed({
  get() {
    return taskStore.filters.search;
  },

  set(value) {
    taskStore.setSearch(value);
  },
});
</script>

<template>
  <div class="w-full lg:w-96">
    <BaseInput label="" placeholder="Search tasks..." v-model="keyword" />
  </div>
</template>
