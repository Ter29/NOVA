import { Drawer } from '../../ui/Drawer/Drawer';
import { Input } from '../../ui/Input/Input';
import { Select } from '../../ui/Select/Select';
import { Textarea } from '../../ui/Textarea/Textarea';
import type { Project, ProjectStatus } from '../../../types/Project';
import { useState, type SubmitEvent, type ChangeEvent } from 'react';
import { Button } from '../../ui/Button/Button';
import { ClientFormDrawer } from '../../clients/ClientFormDrawer';
import { useAppData } from '../../../hooks/useAppData';
import {
  validateBudget,
  validateName,
  validateClient,
  validateDeadline,
} from '../../../utils/validation';
export type SaveOperation = 'created' | 'updated';

interface ProjectFormDrawerProps {
  open: boolean;
  onClose: () => void;
  project?: Project;
  onSaved: (operation: SaveOperation) => void;
}

export const ProjectFormDrawer = ({
  open,
  onClose,
  project,
  onSaved,
}: ProjectFormDrawerProps) => {
  const [title, setTitle] = useState(project?.title ?? '');
  const [clientId, setClientId] = useState(project?.clientId ?? '');
  const [status, setStatus] = useState<ProjectStatus>(
    project?.status ?? 'Planning',
  );
  const [budget, setBudget] = useState(project?.budget?.toString() ?? '');
  const [deadline, setDeadline] = useState(project?.deadline ?? '');
  const [description, setDescription] = useState(project?.description ?? '');
  const [titleError, setTitleError] = useState<string | null>(null);
  const [clientError, setClientError] = useState<string | null>(null);
  const [budgetError, setBudgetError] = useState<string | null>(null);
  const [deadlineError, setDeadlineError] = useState<string | null>(null);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [isClientDrawerOpen, setIsClientDrawerOpen] = useState(false);

  const { data, addProject, updateProject } = useAppData();

  const clientOptions = data.clients.map((client) => {
    return (
      <option value={client.id} key={client.id}>
        {client.name}
      </option>
    );
  });

  function handleClose() {
    setTitle('');
    setClientId('');
    setStatus('Planning');
    setBudget('');
    setDeadline('');
    setDescription('');
    setTitleError(null);
    setClientError(null);
    setBudgetError(null);
    setDeadlineError(null);
    setErrorMessage(null);

    onClose();
  }
  function handleStatusChange(event: ChangeEvent<HTMLSelectElement>) {
    const currentStatus = event.target.value;
    if (
      currentStatus === 'Planning' ||
      currentStatus === 'In Progress' ||
      currentStatus === 'Review' ||
      currentStatus === 'Completed'
    )
      setStatus(currentStatus);
  }
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const titleValidationError = validateName(title);
    const budgetValidationError = validateBudget(budget);
    const clientValidationError = validateClient(clientId, data.clients);
    const deadlineValidationError = validateDeadline(deadline);
    setTitleError(titleValidationError);
    setBudgetError(budgetValidationError);
    setClientError(clientValidationError);
    setDeadlineError(deadlineValidationError);

    if (
      titleValidationError !== null ||
      clientValidationError !== null ||
      budgetValidationError !== null ||
      deadlineValidationError !== null
    ) {
      return;
    }
    const now = new Date().toISOString();
    const savedProject: Project = {
      ...project,
      id: project?.id ?? crypto.randomUUID(),
      title: title.trim(),
      clientId,
      budget: Number(budget),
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
  }
  return (
    <Drawer
      open={open}
      title={project ? 'Edit project' : 'Add project'}
      onClose={handleClose}
    >
      <form onSubmit={handleSubmit} noValidate>
        <Input
          id="new-project-name"
          label="Project name"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          error={titleError ?? undefined}
        />
        <Select
          id="project-client"
          label="Client"
          value={clientId}
          onChange={(event) => setClientId(event.target.value)}
          error={clientError ?? undefined}
        >
          <option value="" disabled>
            Select client
          </option>
          {clientOptions}
        </Select>
        <Button
          variant="secondary"
          type="button"
          onClick={() => {
            setIsClientDrawerOpen(true);
          }}
        >
          Add new client
        </Button>
        <Select
          id="project-status"
          label="Status"
          value={status}
          onChange={handleStatusChange}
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
        open={isClientDrawerOpen}
        onClose={() => setIsClientDrawerOpen(false)}
        onCreated={(client) => setClientId(client.id)}
      />
      {errorMessage && <p role="alert">{errorMessage}</p>}
    </Drawer>
  );
};
