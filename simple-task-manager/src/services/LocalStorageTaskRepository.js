/**
 * --------------------------------------------------------------------
 * LocalStorage Repository
 *
 * Handles all persistence.
 *
 * Components should NEVER call localStorage directly.
 * --------------------------------------------------------------------
 */

import TaskRepository from './TaskRepository';

import { STORAGE_KEYS } from './StorageKeys';

import { generateId } from '@/utils/uuid';

import { now } from '@/utils/date';

import { validateTask } from './validators/TaskValidator';

import { DEFAULT_TASK_STATUS } from '@/constants/task';

export default class LocalStorageTaskRepository extends TaskRepository {
  getAll() {
    const tasks = localStorage.getItem(STORAGE_KEYS.TASKS);

    return tasks ? JSON.parse(tasks) : [];
  }

  save(tasks) {
    localStorage.setItem(
      STORAGE_KEYS.TASKS,

      JSON.stringify(tasks)
    );
  }

  getById(id) {
    return this.getAll()

      .find((task) => task.id === id);
  }

  create(task) {
    validateTask(task);

    const tasks = this.getAll();

    const newTask = {
      ...task,

      id: generateId(),

      status: DEFAULT_TASK_STATUS,

      createdAt: now(),

      updatedAt: now(),
    };

    tasks.push(newTask);

    this.save(tasks);

    return newTask;
  }

  update(id, updates) {
    const tasks = this.getAll();

    const index = tasks.findIndex((t) => t.id === id);

    if (index === -1) {
      throw new Error('Task not found.');
    }

    tasks[index] = {
      ...tasks[index],

      ...updates,

      updatedAt: now(),
    };

    validateTask(tasks[index]);

    this.save(tasks);

    return tasks[index];
  }

  delete(id) {
    const tasks = this.getAll()

      .filter((task) => task.id !== id);

    this.save(tasks);
  }
}
