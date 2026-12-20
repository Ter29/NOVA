import type { Task } from '../types/Task';

export function calculateProjectProgress(
  tasks: Task[],
  projectId: string,
): number {
  const projectTasks = tasks.filter((task) => task.projectId === projectId);
  const totalTasks = projectTasks.length;
  const progress =
    totalTasks === 0
      ? 0
      : (projectTasks.filter((task) => task.completed === true).length /
          totalTasks) *
        100;
  return progress;
}
