import { useContext, useState } from 'react';
import { AppDataContext } from '../store/AppDataContext';
import { ProjectRow } from '../components/projects/ProjectRow/ProjectRow';
import { ProjectFormDrawer } from '../components/projects/ProjectFormDrawer/ProjectFormDrawer';
export const ProjectsPage = () => {
  const context = useContext(AppDataContext);
  if (context === undefined) {
    throw new Error('ProjectsPage має бути всередині AppDataProvider');
  }
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const { data } = context;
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
      />
    );
  });

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Client</th>
            <th>Status</th>
            <th>Progress</th>
            <th>Deadline</th>
            <th>Budget</th>
          </tr>
        </thead>
        <tbody>{table}</tbody>
      </table>
      <p>Кількість проєктів: {data.projects.length}</p>
      <button type="button" onClick={() => setIsDrawerOpen(true)}>
        New project
      </button>
      <ProjectFormDrawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
};
