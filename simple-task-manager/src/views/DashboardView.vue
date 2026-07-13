<script setup>
/**
 * -----------------------------------------------------------------------------
 * File: Dashboard.vue
 *
 * Description:
 * Main dashboard page.
 *
 * Responsibilities:
 * -----------------------------------------------------------------------------
 * • Display Dashboard
 * • Display Statistics
 * • Display Toolbar
 * • Display Task Table
 * • Manage Create/Edit/Delete dialog visibility
 * • Coordinate communication with Pinia Store
 *
 * NOTE:
 * Dashboard acts as the application orchestrator.
 * -----------------------------------------------------------------------------
 */

import { ref } from 'vue';

import TaskStatistics from '@/components/task/TaskStatistics.vue';
import TaskToolbar from '@/components/task/TaskToolbar.vue';
import TaskTable from '@/components/task/TaskTable.vue';

import CreateTaskModal from '@/components/task/CreateTaskModal.vue';
import EditTaskModal from '@/components/task/EditTaskModal.vue';

import ConfirmationDialog from '@/components/common/ConfirmationDialog.vue';

import { useTaskStore } from '@/stores/taskStore';
import { useToastStore } from '@/stores/toastStore';

// -----------------------------------------------------------------------------
// Stores
// -----------------------------------------------------------------------------

const taskStore = useTaskStore();
const toast = useToastStore();

// -----------------------------------------------------------------------------
// Reactive State
// -----------------------------------------------------------------------------

const showCreateModal = ref(false);

const showEditModal = ref(false);

const showDeleteDialog = ref(false);

const selectedTask = ref(null);

const taskToDelete = ref(null);

const deleting = ref(false);

// -----------------------------------------------------------------------------
// Create Task
// -----------------------------------------------------------------------------

function openCreateModal() {
  showCreateModal.value = true;
}

async function createTask(task) {
  try {
    await taskStore.createTask(task);

    toast.success('Task created successfully.');
  } catch (error) {
    toast.error(error.message);
  }
}

// -----------------------------------------------------------------------------
// Edit Task
// -----------------------------------------------------------------------------

function openEditModal(task) {
  selectedTask.value = { ...task };

  showEditModal.value = true;
}

async function updateTask(task) {
  try {
    await taskStore.updateTask(
      task.id,

      task
    );

    toast.success('Task updated successfully.');
  } catch (error) {
    toast.error(error.message);
  }
}

// -----------------------------------------------------------------------------
// Delete Task
// -----------------------------------------------------------------------------

function openDeleteDialog(task) {
  taskToDelete.value = task;

  showDeleteDialog.value = true;
}

async function deleteTask() {
  if (!taskToDelete.value) return;

  deleting.value = true;

  try {
    await taskStore.deleteTask(taskToDelete.value.id);

    toast.success('Task deleted successfully.');

    showDeleteDialog.value = false;

    taskToDelete.value = null;
  } catch (error) {
    toast.error(error.message);
  } finally {
    deleting.value = false;
  }
}
</script>

<template>
  <section class="mx-auto max-w-7xl space-y-8 p-8">
    <!-- =============================================================== -->
    <!-- Header -->
    <!-- =============================================================== -->

    <div>
      <h1 class="text-4xl font-bold text-slate-800">Dashboard</h1>

      <p class="mt-2 text-slate-500">Manage your work efficiently.</p>
    </div>

    <!-- =============================================================== -->
    <!-- Statistics -->
    <!-- =============================================================== -->

    <TaskStatistics />

    <!-- =============================================================== -->
    <!-- Toolbar -->
    <!-- =============================================================== -->

    <TaskToolbar @create="openCreateModal" />

    <!-- =============================================================== -->
    <!-- Task Table -->
    <!-- =============================================================== -->

    <TaskTable @edit="openEditModal" @delete="openDeleteDialog" />

    <!-- =============================================================== -->
    <!-- Create Modal -->
    <!-- =============================================================== -->

    <CreateTaskModal v-model="showCreateModal" @submit="createTask" />

    <!-- =============================================================== -->
    <!-- Edit Modal -->
    <!-- =============================================================== -->

    <EditTaskModal v-model="showEditModal" :task="selectedTask" @submit="updateTask" />

    <!-- =============================================================== -->
    <!-- Delete Confirmation -->
    <!-- =============================================================== -->

    <ConfirmationDialog
      v-model="showDeleteDialog"
      title="Delete Task"
      message="Are you sure you want to permanently delete this task? This action cannot be undone."
      confirm-text="Delete Task"
      confirm-variant="danger"
      :loading="deleting"
      @confirm="deleteTask"
    />
  </section>
</template>
