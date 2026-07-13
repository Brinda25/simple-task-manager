<script setup>
/**
 * -----------------------------------------------------------------------------
 * File: TaskActions.vue
 *
 * Description:
 * Renders Edit and Delete action buttons for a task.
 * -----------------------------------------------------------------------------
 */

import { PencilSquareIcon, TrashIcon } from '@heroicons/vue/24/outline';

import BaseIconButton from '@/components/base/BaseIconButton.vue';

const props = defineProps({
  task: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['edit', 'delete']);
</script>

<template>
  <div class="flex items-center gap-2">
    <BaseIconButton title="Edit Task" @click="emit('edit', props.task)">
      <PencilSquareIcon class="h-5 w-5" />
    </BaseIconButton>

    <BaseIconButton title="Delete Task" variant="danger" @click="emit('delete', props.task)">
      <TrashIcon class="h-5 w-5" />
    </BaseIconButton>
  </div>
</template>
