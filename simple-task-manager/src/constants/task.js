/**
 * --------------------------------------------------------------------
 * Task Constants
 *
 * Centralized application constants.
 * Avoid hardcoded strings across the application.
 * --------------------------------------------------------------------
 */

export const TASK_STATUS = Object.freeze({
  ALL: 'ALL',
  PENDING: 'Pending',
  COMPLETED: 'Completed',
});

export const SORT_OPTIONS = Object.freeze({
  DUE_DATE: 'dueDate',
  TITLE: 'title',
  CREATED_AT: 'createdAt',
  UPDATED_AT: 'updatedAt',
});

export const FILTER_OPTIONS = Object.freeze({
  ALL: 'ALL',
  PENDING: 'Pending',
  COMPLETED: 'Completed',
});

export const DEFAULT_TASK_STATUS = TASK_STATUS.PENDING;
