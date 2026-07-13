<script setup>
/**
 * ------------------------------------------------------------
 * Status Badge
 *
 * Used throughout application.
 * ------------------------------------------------------------
 */

import { computed } from 'vue';
import { TASK_STATUS } from '@/constants/task';

const props = defineProps({
  status: {
    type: String,

    default: 'Pending',
  },
});

const badgeClass = computed(() => {
  return props.status === TASK_STATUS.COMPLETED
    ? 'bg-green-100 text-green-700'
    : 'bg-yellow-100 text-yellow-700';
});
</script>

<template>
  <span
    class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
    :class="badgeClass"
  >
    {{ status }}
  </span>
</template>
