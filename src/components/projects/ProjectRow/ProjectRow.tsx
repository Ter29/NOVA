import type { ProjectStatus } from '../../../types/Project';
//import type { Task } from '../../../types/Task';
import { AppDataContext } from '../../../store/AppDataContext';
import { useContext } from 'react';
import { Badge } from '../../ui/Badge/Badge';
import { Link } from 'react-router';

interface ProjectRowProps {
  name: string;
  id: string;
  client: string;
  status: ProjectStatus;
  deadline?: string;
  budget?: number | string;
}
export const ProjectRow = ({
  name,
  id,
  client,
  status,
  deadline,
  budget,
}: ProjectRowProps) => {
  const context = useContext(AppDataContext);
  if (context == undefined) {
    throw new Error('Data error');
  }
  const { data } = context;
  const projectTasks = data.tasks.filter((task) => task.projectId === id);
  const quantityAllTasks = projectTasks.length;
  const progress =
    quantityAllTasks === 0
      ? 0
      : (projectTasks.filter((task) => task.completed === true).length /
          quantityAllTasks) *
        100;
  return (
    <tr>
      <td>
        <Link to={`/projects/${id}`}>{name}</Link>
      </td>
      <td>{client}</td>
      <td>
        <Badge status={status} />
      </td>
      <td>
        <progress
          value={progress}
          max="100"
          aria-label={`Прогрес проєкту ${name}`}
        />
        {Math.round(progress)}%
      </td>
      <td>{deadline}</td>
      <td>{budget}</td>
    </tr>
  );
};
