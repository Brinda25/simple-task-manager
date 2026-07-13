/**
 * ---------------------------------------------------------
 * Task Validator
 *
 * Throws descriptive validation errors.
 * ---------------------------------------------------------
 */

export function validateTask(task) {
  if (!task.title?.trim()) {
    throw new Error('Task title is required.');
  }

  if (!task.description?.trim()) {
    throw new Error('Task description is required.');
  }

  if (!task.dueDate) {
    throw new Error('Due date is required.');
  }

  return true;
}
