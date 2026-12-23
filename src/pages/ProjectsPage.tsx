import './ProjectsPage.css';
import { useState } from 'react';
import { ProjectRow } from '../components/projects/ProjectRow/ProjectRow';
import {
  ProjectFormDrawer,
  type SaveOperation,
} from '../components/projects/ProjectFormDrawer/ProjectFormDrawer';
import { Toast } from '../components/ui/Toast/Toast';
import { ConfirmDialog } from '../components/ui/ConfirmDialog/ConfirmDialog';
import { useAppData } from '../hooks/useAppData';
import { Input } from '../components/ui/Input/Input';
import type { ProjectStatus } from '../types/Project';
import { Button } from '../components/ui/Button/Button';
import { Select } from '../components/ui/Select/Select';
import { EmptyState } from '../components/ui/EmptyState/EmptyState';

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

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'All'>(
    'All',
  );
  const [sortOption, setSortOption] = useState('Recently created');

  const [currentPage, setCurrentPage] = useState(1);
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
        if (
          currentPage === pageNums &&
          filteredProj % 5 === 1 &&
          currentPage !== 1
        ) {
          setCurrentPage(currentPage - 1);
        }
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

  const projectRows = data.projects
    .filter((project) => {
      const titleMatches = project.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      const client = data.clients.find(
        (client) => client.id === project.clientId,
      );
      const clientMatches = client?.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      const matchesSearch = titleMatches || clientMatches;

      const matchesStatus =
        statusFilter === 'All' || project.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortOption) {
        case 'Deadline1':
          return (a.deadline ?? '').localeCompare(b.deadline ?? '');
        case 'Deadline2':
          return (b.deadline ?? '').localeCompare(a.deadline ?? '');
        case 'Budget1':
          return (a.budget ?? 0) - (b.budget ?? 0);
        case 'Budget2':
          return (b.budget ?? 0) - (a.budget ?? 0);
        default: // Recently created
          return Date.parse(b.createdAt) - Date.parse(a.createdAt);
      }
    })
    .map((project) => {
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
  const filteredProj = projectRows.length;
  const pageNums = Math.ceil(filteredProj / 5);
  const buttonNumbers: number[] = [];
  for (let i = 1; i <= pageNums; i++) {
    buttonNumbers.push(i);
  }

  function handleStatusFilterChange(status: ProjectStatus | 'All') {
    setStatusFilter(status);
    setCurrentPage(1);
  }
  const pagesBtn = (
    <div className="pagesBtn">
      {buttonNumbers
        .map((pageNumber) => (
          <Button
            key={pageNumber}
            type="button"
            variant="secondary"
            onClick={() => setCurrentPage(pageNumber)}
          >
            {pageNumber}
          </Button>
        ))
        .slice(currentPage - 1, currentPage + 2)}
    </div>
  );
  const hasProjects = data.projects.length > 0;
  function handleClearFilters() {
    handleStatusFilterChange('All');
    setSearch('');
  }
  return (
    <div>
      {notification !== null && (
        <Toast
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
      <button type="button" onClick={() => setIsDrawerOpen(true)}>
        New project
      </button>
      <ConfirmDialog
        open={isConfirmDialogOpen}
        title="Delete the project"
        description={`Do you want to delete "${selectedProject?.title}"? All associated tasks will also be permanently deleted.`}
        onConfirm={handleConfirmDelete}
        onClose={handleCloseConfirmDialog}
      />
      <div className="filter-block">
        <Input
          id="project-search"
          label="Search project"
          type="search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setCurrentPage(1);
          }}
        />
        <div className="filter-btn">
          <Button
            variant="ghost"
            aria-pressed={statusFilter === 'All'}
            onClick={() => handleStatusFilterChange('All')}
          >
            All
          </Button>
          <Button
            variant="ghost"
            aria-pressed={statusFilter === 'Planning'}
            onClick={() => handleStatusFilterChange('Planning')}
          >
            Planning
          </Button>
          <Button
            variant="ghost"
            aria-pressed={statusFilter === 'In Progress'}
            onClick={() => handleStatusFilterChange('In Progress')}
          >
            In Progress
          </Button>
          <Button
            variant="ghost"
            aria-pressed={statusFilter === 'Review'}
            onClick={() => handleStatusFilterChange('Review')}
          >
            Review
          </Button>
          <Button
            variant="ghost"
            aria-pressed={statusFilter === 'Completed'}
            onClick={() => handleStatusFilterChange('Completed')}
          >
            Completed
          </Button>
        </div>
        <div className="sort-block">
          <Select
            label="Sort by"
            value={sortOption}
            id="project-sort"
            onChange={(event) => setSortOption(event.target.value)}
          >
            <option value="Deadline1">Deadline ↑</option>
            <option value="Deadline2">Deadline ↓</option>
            <option value="Budget1">Budget ↑</option>
            <option value="Budget2">Budget ↓</option>
            <option value="Recently created">Recently created</option>
          </Select>
        </div>
      </div>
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
        <tbody>
          {filteredProj > 0 ? (
            projectRows.slice((currentPage - 1) * 5, (currentPage - 1) * 5 + 5)
          ) : (
            <tr>
              <td colSpan={7} className="projects-empty-state-cell">
                <EmptyState
                  title={
                    hasProjects ? 'No matching projects' : 'No projects yet'
                  }
                  description={
                    'Create your first project to start tracking client work.'
                  }
                  icon={
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h4l2 2h8a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5v-10Z" />
                    </svg>
                  }
                  btnTitle={hasProjects ? 'Clear filters' : '+ New project'}
                  onCreate={
                    hasProjects
                      ? handleClearFilters
                      : () => setIsDrawerOpen(true)
                  }
                />
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <div>
        <p>
          {filteredProj === 0
            ? 'Showing 0 projects'
            : `Showing ${(currentPage - 1) * 5 + 1} - ${Math.min(currentPage * 5, filteredProj)} of ${filteredProj} projects`}
        </p>
        <p>
          Page {currentPage} of {filteredProj === 0 ? 1 : pageNums}
        </p>
        <div className="page-chooser">
          <Button
            variant="secondary"
            type="button"
            onClick={() => {
              if (currentPage > 1) {
                setCurrentPage(currentPage - 1);
              } else {
                setCurrentPage(1);
              }
            }}
            disabled={currentPage === 1}
          >
            <span>{'<'}</span>
          </Button>
          {pagesBtn}
          <Button
            variant="secondary"
            type="button"
            onClick={() => {
              if (currentPage < pageNums) {
                setCurrentPage(currentPage + 1);
              }
            }}
            disabled={currentPage >= pageNums}
          >
            <span>{'>'}</span>
          </Button>
        </div>
      </div>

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
