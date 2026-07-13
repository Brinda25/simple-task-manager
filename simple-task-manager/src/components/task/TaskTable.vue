<script setup>
/**
 * -----------------------------------------------------------------------------
 * File: TaskTable.vue
 *
 * Enterprise Task Table.
 *
 * Responsibilities
 *
 * Render Tasks
 *
 * Empty State
 *
 * Loading
 *
 * Emit Events
 * -----------------------------------------------------------------------------
 */

import { computed } from 'vue';
import { useTaskStore } from '@/stores/taskStore';

import BaseCard from '@/components/base/BaseCard.vue';
import BaseLoader from '@/components/base/BaseLoader.vue';
import BaseEmptyState from '@/components/base/BaseEmptyState.vue';

import TaskRow from './TaskRow.vue';

const taskStore = useTaskStore();

const filteredTasks = computed(() => taskStore.filteredTasks);

const loading = computed(() => taskStore.loading);

const emit = defineEmits(['edit', 'delete']);
</script>

<template>
  <BaseCard>
    <BaseLoader v-if="loading" />

    <BaseEmptyState
      v-else-if="filteredTasks.length === 0"
      title="No Tasks"
      description="Create your first task."
    />

    <div v-else class="overflow-x-auto">
      <table class="min-w-full">
        <thead>
          <tr class="border-b bg-slate-100">
            <th class="px-4 py-3 text-left">ID</th>

            <th class="px-4 py-3 text-left">Title</th>

            <th class="px-4 py-3 text-left">Description</th>

            <th class="px-4 py-3 text-left">Due Date</th>

            <th class="px-4 py-3 text-left">Status</th>

            <th class="px-4 py-3 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          <TaskRow
            v-for="task in filteredTasks"
            :key="task.id"
            :task="task"
            @edit="emit('edit', $event)"
            @delete="emit('delete', $event)"
          />
        </tbody>
      </table>
    </div>
  </BaseCard>
</template>
