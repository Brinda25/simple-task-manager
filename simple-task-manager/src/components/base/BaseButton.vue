<script setup>
/**
 * ------------------------------------------------------------
 * Reusable button component.
 *
 * Supports:
 *
 * - variants
 * - sizes
 * - loading state
 * - disabled state
 * - icons
 * ------------------------------------------------------------
 */

import { computed } from 'vue';

defineOptions({
  inheritAttrs: false,
});

const props = defineProps({
  variant: {
    type: String,

    default: 'primary',
  },

  size: {
    type: String,

    default: 'md',
  },

  loading: {
    type: Boolean,

    default: false,
  },

  disabled: {
    type: Boolean,

    default: false,
  },
});

const variantClasses = {
  primary: 'bg-blue-700 hover:bg-blue-800 text-white',

  success: 'bg-emerald-600 hover:bg-emerald-700 text-white',

  danger: 'bg-red-600 hover:bg-red-700 text-white',

  secondary: 'bg-slate-600 hover:bg-slate-700 text-white',

  outline: 'border border-slate-300 bg-white hover:bg-slate-100 text-slate-700',
};

const sizeClasses = {
  sm: 'px-3 py-2 text-sm',

  md: 'px-4 py-2',

  lg: 'px-6 py-3 text-lg',
};

const classes = computed(() => [
  'rounded-lg',

  'transition',

  'duration-200',

  'font-medium',

  'shadow-sm',

  'disabled:opacity-50',

  'disabled:cursor-not-allowed',

  variantClasses[props.variant],

  sizeClasses[props.size],
]);
</script>

<template>
  <button v-bind="$attrs" :disabled="disabled || loading" :class="classes">
    <span v-if="loading"> Loading... </span>

    <span v-else>
      <slot />
    </span>
  </button>
</template>
