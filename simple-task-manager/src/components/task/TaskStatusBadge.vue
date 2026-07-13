<script setup>
/**
 * -----------------------------------------------------------------------------
 * File: TaskStatusBadge.vue
 *
 * Wrapper around BaseBadge.
 *
 * Future:
 * If status logic changes, only this component changes.
 * -----------------------------------------------------------------------------
 */

import BaseBadge from '@/components/base/BaseBadge.vue';

defineProps({
  status: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <BaseBadge :status="status" />
</template>
