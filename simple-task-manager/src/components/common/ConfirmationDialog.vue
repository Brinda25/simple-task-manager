<script setup>
/**
 * -----------------------------------------------------------------------------
 * File: ConfirmationDialog.vue
 *
 * Generic confirmation dialog.
 *
 * Can be reused for:
 * - Delete
 * - Logout
 * - Archive
 * - Reset
 * - Clear All
 * -----------------------------------------------------------------------------
 */

import { computed } from 'vue';
import BaseModal from '@/components/base/BaseModal.vue';
import BaseButton from '@/components/base/BaseButton.vue';

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },

  title: {
    type: String,
    default: 'Confirmation',
  },

  message: {
    type: String,
    default: 'Are you sure?',
  },

  confirmText: {
    type: String,
    default: 'Confirm',
  },

  cancelText: {
    type: String,
    default: 'Cancel',
  },

  confirmVariant: {
    type: String,
    default: 'danger',
  },

  loading: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel']);

const visible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

function close() {
  visible.value = false;
  emit('cancel');
}

function confirm() {
  emit('confirm');
}
</script>

<template>
  <BaseModal v-model="visible">
    <template #header>
      <h2 class="text-xl font-semibold">
        {{ title }}
      </h2>
    </template>

    <template #body>
      <p class="text-slate-600">
        {{ message }}
      </p>

      <div class="mt-8 flex justify-end gap-3">
        <BaseButton variant="outline" @click="close">
          {{ cancelText }}
        </BaseButton>

        <BaseButton :variant="confirmVariant" :loading="loading" @click="confirm">
          {{ confirmText }}
        </BaseButton>
      </div>
    </template>
  </BaseModal>
</template>
