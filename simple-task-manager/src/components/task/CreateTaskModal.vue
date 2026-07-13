<script setup>
/**
 * -----------------------------------------------------------------------------
 * CreateTaskModal.vue
 *
 * Pure presentation component.
 * -----------------------------------------------------------------------------
 */

import { computed } from 'vue';

import BaseModal from '@/components/base/BaseModal.vue';
import TaskForm from './TaskForm.vue';

const props = defineProps({
  modelValue: Boolean,
});

const emit = defineEmits(['update:modelValue', 'submit']);

const modalVisible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

function close() {
  modalVisible.value = false;
}

function handleSubmit(task) {
  emit('submit', task);

  close();
}
</script>

<template>
  <BaseModal v-model="modalVisible">
    <template #header>
      <h2 class="text-xl font-bold">Create New Task</h2>
    </template>

    <template #body>
      <TaskForm @submit="handleSubmit" @cancel="close" />
    </template>
  </BaseModal>
</template>
