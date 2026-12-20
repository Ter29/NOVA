import { useState } from 'react';
import { ProjectRow } from '../components/projects/ProjectRow/ProjectRow';
import {
  ProjectFormDrawer,
  type SaveOperation,
} from '../components/projects/ProjectFormDrawer/ProjectFormDrawer';
import { Toast } from '../components/ui/Toast/Toast';
import { ConfirmDialog } from '../components/ui/ConfirmDialog/ConfirmDialog';
import { useAppData } from '../hooks/useAppData';

interface Notification {
  message: string;
  type: 'success' | 'error';
}
export const ProjectsPage = () => {
  const { data, deleteProject } = useAppData();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);

  const [selectedProjectId, setSelectedProjectId] = useState<
    string | undefined
  >(undefined);

  const [notification, setNotification] = useState<Notification | null>(null);
  const selectedProject = data.projects.find(
    (project) => project.id === selectedProjectId,
  );

  function handleEditProject(id: string) {
    setSelectedProjectId(id);
    setIsDrawerOpen(true);
  }
  function handleDeleteRequest(id: string) {
    setSelectedProjectId(id);
    setIsConfirmDialogOpen(true);
  }
  function handleConfirmDelete() {
    if (selectedProject !== undefined) {
      const isDeleted = deleteProject(selectedProject);
      if (isDeleted) {
        setNotification({
          message: 'Successfully deleted project!',
          type: 'success',
        });
      } else {
        setNotification({
          message: "We couldn't delete the project.",
          type: 'error',
        });
      }
    } else {
      setNotification({ message: 'Project not found!', type: 'error' });
    }
    setSelectedProjectId(undefined);
    setIsConfirmDialogOpen(false);
  }
  function handleCloseConfirmDialog() {
    setIsConfirmDialogOpen(false);
    setSelectedProjectId(undefined);
    setNotification(null);
  }
  function handleProjectSaved(operation: SaveOperation) {
    setNotification({
      message:
        operation === 'created'
          ? 'Successfully created project'
          : 'Successfully updated project',
      type: 'success',
    });
  }
  const projectRows = data.projects.map((project) => {
    const client = data.clients.find((c) => c.id === project.clientId)?.name;
    return (
      <ProjectRow
        id={project.id}
        key={project.id}
        name={project.title}
        client={client ?? 'Client not found'}
        status={project.status}
        deadline={project.deadline ?? '-'}
        budget={project.budget ?? '-'}
        onEdit={handleEditProject}
        onDelete={handleDeleteRequest}
      />
    );
  });

  return (
    <div>
      {notification !== null && (
        <Toast
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
      <ConfirmDialog
        open={isConfirmDialogOpen}
        title="Delete the project"
        description={`Do you want to delete "${selectedProject?.title}"? All associated tasks will also be permanently deleted.`}
        onConfirm={handleConfirmDelete}
        onClose={handleCloseConfirmDialog}
      />
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Client</th>
            <th>Status</th>
            <th>Progress</th>
            <th>Deadline</th>
            <th>Budget</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>{projectRows}</tbody>
      </table>
      <p>Total projects: {data.projects.length}</p>
      <button type="button" onClick={() => setIsDrawerOpen(true)}>
        New project
      </button>
      <ProjectFormDrawer
        key={selectedProject?.id ?? 'create'}
        open={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedProjectId(undefined);
        }}
        onSaved={handleProjectSaved}
        project={selectedProject}
      />
    </div>
  );
};
