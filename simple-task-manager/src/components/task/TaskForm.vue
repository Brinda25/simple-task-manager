<script setup>
/**
 * -----------------------------------------------------------------------------
 * File : TaskForm.vue
 *
 * Description
 * -----------------------------------------------------------------------------
 * Generic reusable task form.
 *
 * Responsibilities
 * -----------------------------------------------------------------------------
 * • Capture task details
 * • Perform UI validation
 * • Emit submit event
 *
 * This component DOES NOT know anything about
 * LocalStorage, Repository or Pinia.
 *
 * -----------------------------------------------------------------------------
 */

import { reactive, watch } from 'vue';

import BaseInput from '@/components/base/BaseInput.vue';
import BaseTextarea from '@/components/base/BaseTextarea.vue';
import BaseDatePicker from '@/components/base/BaseDatePicker.vue';
import BaseButton from '@/components/base/BaseButton.vue';
import { TASK_STATUS } from '@/constants/task';
import { ChevronDownIcon } from '@heroicons/vue/24/solid';

const props = defineProps({
  task: {
    type: Object,

    default: () => ({
      title: '',

      description: '',

      dueDate: '',
    }),
  },

  submitLabel: {
    type: String,

    default: 'Create Task',
  },
});

const emit = defineEmits(['submit', 'cancel']);

const form = reactive({
  id: null,

  title: '',

  description: '',

  dueDate: '',

  status: TASK_STATUS.PENDING,
});

const errors = reactive({
  title: '',

  description: '',

  dueDate: '',
});

watch(
  () => props.task,
  (task) => {
    if (!task) return;

    form.id = task.id ?? null;

    form.title = task.title ?? '';

    form.description = task.description ?? '';

    form.dueDate = task.dueDate ?? '';

    form.status = task.status ?? TASK_STATUS.PENDING;
  },
  {
    immediate: true,
  }
);

function validate() {
  errors.title = '';

  errors.description = '';

  errors.dueDate = '';

  let valid = true;

  if (!form.title.trim()) {
    errors.title = 'Title is required.';

    valid = false;
  } else if (form.title.length > 100) {
    errors.title = 'Maximum 100 characters allowed.';

    valid = false;
  }

  if (!form.description.trim()) {
    errors.description = 'Description is required.';

    valid = false;
  } else if (form.description.length > 500) {
    errors.description = 'Maximum 500 characters allowed.';

    valid = false;
  }

  if (!form.dueDate) {
    errors.dueDate = 'Due date is required.';

    valid = false;
  }

  const today = new Date()

    .toISOString()

    .split('T')[0];

  if (form.dueDate && form.dueDate < today) {
    errors.dueDate = 'Due date cannot be in the past.';

    valid = false;
  }

  return valid;
}

function submitForm() {
  if (!validate()) {
    return;
  }

  emit('submit', {
    ...form,
  });
}
</script>

<template>
  <form class="space-y-6" @submit.prevent="submitForm">
    <BaseInput
      label="Task Title"
      placeholder="Enter task title"
      v-model="form.title"
      :error="errors.title"
    />

    <BaseTextarea
      label="Description"
      placeholder="Describe the task"
      v-model="form.description"
      :error="errors.description"
    />

    <BaseDatePicker label="Due Date" v-model="form.dueDate" :error="errors.dueDate" />

    <div class="relative">
      <select
        v-model="form.status"
        class="w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 py-2 pr-10 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option :value="TASK_STATUS.PENDING">Pending</option>
        <option :value="TASK_STATUS.COMPLETED">Completed</option>
      </select>

      <ChevronDownIcon
        class="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500"
      />
    </div>

    <div class="flex justify-end gap-3">
      <BaseButton variant="outline" type="button" @click="$emit('cancel')"> Cancel </BaseButton>

      <BaseButton type="submit">
        {{ submitLabel }}
      </BaseButton>
    </div>
  </form>
</template>
