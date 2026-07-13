<script setup>
import { computed } from 'vue';

import BaseModal from '@/components/base/BaseModal.vue';

import TaskForm from './TaskForm.vue';

const props = defineProps({
  modelValue: Boolean,

  task: Object,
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
      <h2 class="text-xl font-bold">Edit Task</h2>
    </template>

    <template #body>
      <TaskForm :task="task" submit-label="Update Task" @submit="handleSubmit" @cancel="close" />
    </template>
  </BaseModal>
</template>
