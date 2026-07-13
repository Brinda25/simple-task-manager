/**
 * ---------------------------------------------------------
 * Maps raw objects into domain model.
 * ---------------------------------------------------------
 */

export function mapTask(task) {
  return {
    id: task.id,

    title: task.title,

    description: task.description,

    dueDate: task.dueDate,

    status: task.status,

    createdAt: task.createdAt,

    updatedAt: task.updatedAt,
  };
}
