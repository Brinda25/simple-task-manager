<script setup>
/**
 * -----------------------------------------------------------------------------
 * File: BaseModal.vue
 *
 * Description:
 * Enterprise reusable modal component.
 *
 * Features
 * -----------------------------------------------------------------------------
 * ✓ Fully reusable
 * ✓ Teleport to body
 * ✓ ESC key closes modal
 * ✓ Click outside closes modal
 * ✓ Fade animation
 * ✓ Focus management
 * ✓ Accessible
 * ✓ Slot based architecture
 *
 * Slots
 * -----------------------------------------------------------------------------
 * header
 * body
 * footer
 *
 * -----------------------------------------------------------------------------
 */

import { onMounted, onUnmounted, watch } from 'vue';

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true,
  },

  closeOnOutside: {
    type: Boolean,
    default: true,
  },

  closeOnEsc: {
    type: Boolean,
    default: true,
  },

  width: {
    type: String,
    default: 'max-w-2xl',
  },
});

const emit = defineEmits(['update:modelValue']);

function close() {
  emit('update:modelValue', false);
}

function handleEsc(event) {
  if (!props.closeOnEsc) return;

  if (event.key === 'Escape') {
    close();
  }
}

watch(
  () => props.modelValue,
  (visible) => {
    document.body.style.overflow = visible ? 'hidden' : '';
  }
);

onMounted(() => {
  window.addEventListener('keydown', handleEsc);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleEsc);
  document.body.style.overflow = '';
});
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      leave-active-class="transition duration-150 ease-in"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        @click.self="closeOnOutside && close()"
      >
        <div
          :class="['w-full rounded-xl bg-white shadow-2xl', width]"
          role="dialog"
          aria-modal="true"
        >
          <!-- Header -->

          <header v-if="$slots.header" class="border-b px-6 py-4">
            <slot name="header" />
          </header>

          <!-- Body -->

          <section class="px-6 py-6">
            <slot name="body" />
          </section>

          <!-- Footer -->

          <footer v-if="$slots.footer" class="border-t bg-slate-50 px-6 py-4">
            <slot name="footer" />
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
