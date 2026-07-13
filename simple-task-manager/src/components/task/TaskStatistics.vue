<script setup>
/**
 * -----------------------------------------------------------------------------
 * Dashboard Statistics
 * -----------------------------------------------------------------------------
 */

import { storeToRefs } from 'pinia';

import { useTaskStore } from '@/stores/taskStore';

import StatisticsCard from './StatisticsCard.vue';

const taskStore = useTaskStore();

const { totalTasks, pendingCount, completedCount, overdueTasks } = storeToRefs(taskStore);
</script>

<template>
  <section class="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
    <StatisticsCard title="Total Tasks" :value="totalTasks" icon="📋" color="blue" />

    <StatisticsCard title="Pending" :value="pendingCount" icon="⏳" color="amber" />

    <StatisticsCard title="Completed" :value="completedCount" icon="✅" color="emerald" />

    <StatisticsCard title="Overdue" :value="overdueTasks.length" icon="⚠" color="red" />
  </section>
</template>
