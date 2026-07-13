/**
 * Repository Factory
 */

import LocalStorageTaskRepository from './LocalStorageTaskRepository';

const taskRepository = new LocalStorageTaskRepository();

export { taskRepository };
