/**
 * -----------------------------------------------------------------------------
 * Toast Store
 *
 * Global notification service.
 *
 * -----------------------------------------------------------------------------
 */

import { defineStore } from 'pinia';

let id = 0;

export const useToastStore = defineStore('toast', {
  state: () => ({
    toasts: [],
  }),

  actions: {
    show({
      type = 'success',

      title,

      message,

      duration = 3000,
    }) {
      const toast = {
        id: ++id,

        type,

        title,

        message,
      };

      this.toasts.push(toast);

      setTimeout(() => {
        this.remove(toast.id);
      }, duration);
    },

    success(message) {
      this.show({
        type: 'success',

        title: 'Success',

        message,
      });
    },

    error(message) {
      this.show({
        type: 'error',

        title: 'Error',

        message,
      });
    },

    warning(message) {
      this.show({
        type: 'warning',

        title: 'Warning',

        message,
      });
    },

    remove(id) {
      this.toasts = this.toasts.filter((toast) => toast.id !== id);
    },
  },
});
