import type { ProjectStatus } from '../../../types/Project';
import { Badge } from '../../ui/Badge/Badge';
import { Link } from 'react-router';
import { Button } from '../../ui/Button/Button';
import { useAppData } from '../../../hooks/useAppData';

interface ProjectRowProps {
  name: string;
  id: string;
  client: string;
  status: ProjectStatus;
  deadline?: string;
  budget?: number | string;
  onEdit?: (id: string) => void;
  onDelete: (id: string) => void;
}
export const ProjectRow = ({
  name,
  id,
  client,
  status,
  deadline,
  budget,
  onEdit,
  onDelete,
}: ProjectRowProps) => {

  const { data } = useAppData();
  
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
      <td>
        <Button variant="secondary" type="button" onClick={() => onEdit?.(id)}>
          Edit
        </Button>
        <Button variant="danger" type="button" onClick={() => onDelete(id)}>
          Delete
        </Button>
      </td>
    </tr>
  );
};
