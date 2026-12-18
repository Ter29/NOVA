import { useContext, useState } from 'react';
import { AppDataContext } from '../store/AppDataContext';
import { ProjectRow } from '../components/projects/ProjectRow/ProjectRow';
import { ProjectFormDrawer } from '../components/projects/ProjectFormDrawer/ProjectFormDrawer';
import { Toast } from '../components/ui/Toast/Toast';
import { ConfirmDialog } from '../components/ui/ConfirmDialog/ConfirmDialog';
export const ProjectsPage = () => {
  const context = useContext(AppDataContext);
  if (context === undefined) {
    throw new Error('ProjectsPage має бути всередині AppDataProvider');
  }
  const { data, deleteProject } = context;

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);

  const [selectedProjectId, setSelectedProjectId] = useState<
    string | undefined
  >(undefined);

  const [notification, setNotification] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'error'>('success');
  const selectedProject = data.projects.find(
    (project) => project.id === selectedProjectId,
  );

  const table = data.projects.map((project) => {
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
        onEdit={(id) => {
          setSelectedProjectId(id);
          setIsDrawerOpen(true);
        }}
        onDelete={(id) => {
          setSelectedProjectId(id);
          setIsConfirmDialogOpen(true);
        }}
      />
    );
  });

  return (
    <div>
      {notification !== null && (
        <Toast
          message={notification}
          type={toastType}
          onClose={() => setNotification(null)}
        />
      )}
      <ConfirmDialog
        open={isConfirmDialogOpen}
        title="Delete the project"
        description={`Do you want to delete "${selectedProject?.title}"? All associated tasks will also be permanently deleted.`}
        onConfirm={() => {
          if (selectedProject !== undefined) {
            const isDeleted = deleteProject(selectedProject);
            if (isDeleted) {
              setNotification('Successfully deleted project!');
              setToastType('success');
            } else {
              setNotification("We couldn't delete the project.");
              setToastType('error');
            }
          } else {
            setNotification('Project not found!');
            setToastType('error');
          }
          setSelectedProjectId(undefined);
          setIsConfirmDialogOpen(false);
        }}
        onClose={() => {
          setIsConfirmDialogOpen(false);
          setSelectedProjectId(undefined);
          setNotification(null);
        }}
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
        <tbody>{table}</tbody>
      </table>
      <p>Кількість проєктів: {data.projects.length}</p>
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
        onSaved={(operation) => {
          setNotification(
            operation === 'created'
              ? 'Successfully created project'
              : 'Successfully updated project',
          );
          setToastType('success');
        }}
        project={selectedProject}
      />
    </div>
  );
};
