import { Drawer } from '../../ui/Drawer/Drawer';
import { Input } from '../../ui/Input/Input';
import { Select } from '../../ui/Select/Select';
import { Textarea } from '../../ui/Textarea/Textarea';
import type { Project, ProjectStatus } from '../../../types/Project';
import { useState, useContext } from 'react';
import { AppDataContext } from '../../../store/AppDataContext';
import { Button } from '../../ui/Button/Button';
import { ClientFormDrawer } from '../../clients/ClientFormDrawer';
type SaveOperation = 'created' | 'updated';

interface ProjectFormDrawerProps {
  open: boolean;
  onClose: () => void;
  project?: Project;
  onSaved: (project: SaveOperation) => void;
}

export const ProjectFormDrawer = ({
  open,
  onClose,
  project,
  onSaved
}: ProjectFormDrawerProps) => {
  const [name, setName] = useState(project?.title ?? '');
  const [clientId, setClientId] = useState(project?.clientId ?? '');
  const [status, setStatus] = useState<ProjectStatus>(
    project?.status ?? 'Planning',
  );
  const [budget, setBudget] = useState(project?.budget?.toString() ?? '');
  const [deadline, setDeadline] = useState(project?.deadline ?? '');
  const [description, setDescription] = useState(project?.description ?? '');
  const [nameError, setNameError] = useState<string | null>(null);
  const [clientError, setClientError] = useState<string | null>(null);
  const [budgetError, setBudgetError] = useState<string | null>(null);
  const [deadlineError, setDeadlineError] = useState<string | null>(null);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const context = useContext(AppDataContext);
  if (context === undefined) {
    throw new Error('ProjectFormDrawer має бути всередині AppDataProvider');
  }
  const { data, addProject, updateProject } = context;

  const clients = data.clients.map((client) => {
    return (
      <option value={client.id} key={client.id}>
        {client.name}
      </option>
    );
  });
  function handleClose() {
    setName('');
    setClientId('');
    setStatus('Planning');
    setBudget('');
    setDeadline('');
    setDescription('');
    setNameError(null);
    setClientError(null);
    setBudgetError(null);
    setDeadlineError(null);
    setErrorMessage(null);

    onClose();
  }
  return (
    <Drawer
      open={open}
      title={project ? 'Edit project' : 'Add project'}
      onClose={handleClose}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const trimmedName = name.trim();
          if (trimmedName === '') {
            setNameError('Enter a project name!');
          } else {
            setNameError(null);
          }
          const isBudgetValid = () => {
            const newBudget = Number(budget);
            if (budget !== '' && Number.isFinite(newBudget) && newBudget >= 0) {
              return true;
            }
            return false;
          };
          const isClientValid = data.clients.some(
            (currClient) => currClient.id === clientId,
          );
          if (!isClientValid) {
            setClientError(`Client doesn't exists!`);
          } else {
            setClientError(null);
          }
          const currBudget = Number(budget);
          if (!isBudgetValid()) {
            setBudgetError('Input valid budget!');
          } else {
            setBudgetError(null);
          }
          if (deadline === '') {
            setDeadlineError('No deadline!');
          } else {
            setDeadlineError(null);
          }

          if (
            trimmedName === '' ||
            !isClientValid ||
            !isBudgetValid() ||
            deadline === ''
          ) {
            return;
          }
          const now = new Date().toISOString();
          const savedProject: Project = {
            ...project,
            id: project?.id ?? crypto.randomUUID(),
            title: trimmedName,
            clientId,
            budget: currBudget,
            deadline,
            description,
            status,
            createdAt: project?.createdAt ?? now,
            updatedAt: now,
          };
          const operation: SaveOperation = project ? 'updated' : 'created';
          const isSaved = project
            ? updateProject(savedProject)
            : addProject(savedProject);

          if (isSaved) {
            onSaved(operation);
            handleClose();
          } else {
            setErrorMessage('Failed to save the project. Please try again!');
          }
        }}
        noValidate
      >
        <Input
          id="new-project-name"
          label="Project name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          error={nameError ?? undefined}
        />
        <Select
          id="project-client"
          label="Client"
          value={clientId}
          onChange={(event) => setClientId(event.target.value)}
          error={clientError ?? undefined}
        >
          <option value="" disabled>
            Оберіть клієнта
          </option>
          {clients}
        </Select>
        <Button
          variant="secondary"
          type="button"
          onClick={() => {
            setIsDrawerOpen(true);
          }}
        >
          Add new client
        </Button>
        <Select
          id="project-status"
          label="Status"
          value={status}
          onChange={(event) => {
            const currentStatus = event.target.value;
            if (
              currentStatus === 'Planning' ||
              currentStatus === 'In Progress' ||
              currentStatus === 'Review' ||
              currentStatus === 'Completed'
            )
              setStatus(currentStatus);
          }}
        >
          <option value="Planning">Planning</option>
          <option value="In Progress">In Progress</option>
          <option value="Review">Review</option>
          <option value="Completed">Completed</option>
        </Select>
        <Input
          id="project-budget"
          type="number"
          min={0}
          label="Budget"
          value={budget}
          onChange={(event) => setBudget(event.target.value)}
          error={budgetError ?? undefined}
        />
        <Input
          id="project-deadline"
          type="date"
          label="Deadline"
          value={deadline}
          onChange={(event) => setDeadline(event.target.value)}
          error={deadlineError ?? undefined}
        />
        <Textarea
          id="project-description"
          label="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        <Button type="submit" variant="primary">
          {project ? 'Update project' : 'Add project'}
        </Button>
        <Button type="button" variant="secondary" onClick={() => handleClose()}>
          Cancel
        </Button>
      </form>
      <ClientFormDrawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onCreated={(client) => setClientId(client.id)}
      />
      {errorMessage && <p role="alert">{errorMessage}</p>}
    </Drawer>
  );
};
