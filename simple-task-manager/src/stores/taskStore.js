/**
 * -----------------------------------------------------------------------------
 * File: taskStore.js
 *
 * Description:
 * Centralized Task Store.
 *
 * Responsibilities
 * -----------------------------------------------------------------------------
 * • Maintain application state
 * • Call repository layer
 * • Expose computed getters
 * • Handle loading state
 * • Handle errors
 * • Filter tasks
 * • Search tasks
 *
 * Components should NEVER call the repository directly.
 *
 * -----------------------------------------------------------------------------
 */

import { defineStore } from 'pinia';
import { taskRepository } from '@/services';
import { TASK_STATUS, FILTER_OPTIONS, SORT_OPTIONS } from '@/constants/task';

export const useTaskStore = defineStore('tasks', {
  state: () => ({
    tasks: [],

    loading: false,

    error: null,

    filters: {
      search: '',

      status: FILTER_OPTIONS.ALL,

      sortBy: SORT_OPTIONS.DUE_DATE,

      sortOrder: 'asc',
    },
  }),

  getters: {
    totalTasks: (state) => state.tasks.length,

    completedTasks: (state) => state.tasks.filter((task) => task.status === TASK_STATUS.COMPLETED),

    pendingTasks: (state) => state.tasks.filter((task) => task.status === TASK_STATUS.PENDING),

    completedCount() {
      return this.completedTasks.length;
    },

    pendingCount() {
      return this.pendingTasks.length;
    },

    overdueTasks(state) {
      const today = new Date().toISOString().split('T')[0];

      return state.tasks.filter(
        (task) => task.status === TASK_STATUS.PENDING && task.dueDate < today
      );
    },

    filteredTasks(state) {
      let tasks = [...state.tasks];

      if (state.filters.status !== FILTER_OPTIONS.ALL) {
        tasks = tasks.filter((task) => task.status === state.filters.status);
      }

      if (state.filters.search) {
        const keyword = state.filters.search.toLowerCase();

        tasks = tasks.filter(
          (task) =>
            task.title.toLowerCase().includes(keyword) ||
            task.description.toLowerCase().includes(keyword)
        );
      }

      const direction = state.filters.sortOrder === 'asc' ? 1 : -1;

      switch (state.filters.sortBy) {
        case SORT_OPTIONS.TITLE:
          tasks.sort((a, b) => a.title.localeCompare(b.title) * direction);

          break;

        case SORT_OPTIONS.CREATED_AT:
          tasks.sort((a, b) => (new Date(a.createdAt) - new Date(b.createdAt)) * direction);

          break;

        default:
          tasks.sort((a, b) => (new Date(a.dueDate) - new Date(b.dueDate)) * direction);
      }

      return tasks;
    },
  },

  actions: {
    async loadTasks() {
      this.loading = true;

      this.error = null;

      try {
        this.tasks = taskRepository.getAll();
      } catch (error) {
        this.error = error.message;
      } finally {
        this.loading = false;
      }
    },

    async createTask(task) {
      try {
        const created = taskRepository.create(task);

        this.tasks.push(created);
      } catch (error) {
        this.error = error.message;

        throw error;
      }
    },

    async updateTask(id, updates) {
      try {
        const updated = taskRepository.update(id, updates);

        const index = this.tasks.findIndex((task) => task.id === id);

        if (index !== -1) {
          this.tasks[index] = updated;
        }
      } catch (error) {
        this.error = error.message;

        throw error;
      }
    },

    async deleteTask(id) {
      this.error = null;

      try {
        taskRepository.delete(id);

        this.tasks = this.tasks.filter((task) => task.id !== id);
      } catch (error) {
        this.error = error.message;

        throw error;
      }
    },

    setSearch(keyword) {
      this.filters.search = keyword;
    },

    setStatusFilter(status) {
      this.filters.status = status;
    },

    resetFilters() {
      this.filters.search = '';

      this.filters.status = FILTER_OPTIONS.ALL;
    },

    setSortBy(sortBy) {
      this.filters.sortBy = sortBy;
    },

    setSortOrder(order) {
      this.filters.sortOrder = order;
    },
  },
});
