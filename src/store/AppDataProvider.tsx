import type { ReactNode } from 'react';
import { useState } from 'react';
import { initialData } from './initialData';
import { AppDataContext } from './AppDataContext.ts';
import type { Project } from '../types/Project.ts';
import { readAppData, writeAppData } from './storage.ts';
import type { AppData } from '../types/AppData';
import type { Client } from '../types/Client.ts';

interface AppDataProviderProps {
  children: ReactNode;
}
interface InitialLoadResult {
  data: AppData;
  storageError: string | null;
}

function loadInitialState(): InitialLoadResult {
  try {
    const data = readAppData();
    if (data !== null) {
      return {
        data: data,
        storageError: null,
      };
    } else {
      return {
        data: initialData,
        storageError: null,
      };
    }
  } catch (error) {
    console.error(error);
    return {
      data: initialData,
      storageError: 'Не вдалося завантажити збережені дані.',
    };
  }
}

export const AppDataProvider = ({ children }: AppDataProviderProps) => {
  const [initialLoad] = useState(loadInitialState);
  const [data, setData] = useState(initialLoad.data);
  const [saveError, setSaveError] = useState<string | null>(null);

  function addProject(project: Project): boolean {
    const nextData: AppData = {
      ...data,
      projects: [...data.projects, project],
    };
    return updateData(nextData);
  }
  function addClient(client: Client): boolean {
    const nextData: AppData = {
      ...data,
      clients: [...data.clients, client],
    };
    return updateData(nextData);
  }
  function updateProject(project: Project): boolean {
    if (!data.projects.some((curr) => curr.id === project.id)) {
      return false;
    }
    const nextData: AppData = {
      ...data,
      projects: data.projects.map((curr) =>
        curr.id === project.id ? project : curr,
      ),
    };
    return updateData(nextData);
  }
  function deleteProject(project: Project): boolean {
    if (!data.projects.some((curr) => curr.id === project.id)) {
      return false;
    }
    const nextData: AppData = {
      ...data,
      projects: data.projects.filter((curr) => curr.id !== project.id),
      tasks: data.tasks.filter((curr) => curr.projectId !== project.id)
    };
    return updateData(nextData);
  }
  function updateData(nextData: AppData): boolean {
    if (initialLoad.storageError !== null) {
      return false;
    }
    try {
      writeAppData(nextData);
      setSaveError(null);
    } catch (error) {
      console.error(error);
      setSaveError('Failed to save changes. Please try again.');
      return false;
    }
    setData(nextData);
    return true;
  }
  return (
    <AppDataContext.Provider
      value={{ data, addProject, addClient, updateProject, deleteProject }}
    >
      {initialLoad.storageError !== null && (
        <p role="alert">{initialLoad.storageError}</p>
      )}
      {saveError !== null && <p role="alert">{saveError}</p>}
      {children}
    </AppDataContext.Provider>
  );
};
