<script setup>
/**
 * -----------------------------------------------------------------------------
 * File: TaskRow.vue
 *
 * Renders one task row.
 * -----------------------------------------------------------------------------
 */

import TaskActions from './TaskActions.vue';
import TaskStatusBadge from './TaskStatusBadge.vue';

defineProps({
  task: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['edit', 'delete']);
</script>

<template>
  <tr class="hover:bg-slate-50 transition">
    <td class="px-4 py-4 text-sm">
      {{ task.id.substring(0, 8) }}
    </td>

    <td class="px-4 py-4 font-medium">
      {{ task.title }}
    </td>

    <td class="max-w-xs truncate px-4 py-4">
      {{ task.description }}
    </td>

    <td class="px-4 py-4">
      {{ task.dueDate }}
    </td>

    <td class="px-4 py-4">
      <TaskStatusBadge :status="task.status" />
    </td>

    <td class="px-4 py-4">
      <TaskActions :task="task" @edit="emit('edit', $event)" @delete="emit('delete', $event)" />
    </td>
  </tr>
</template>
