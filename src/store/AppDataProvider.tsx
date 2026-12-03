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

  function addProject(project: Project) {
    const nextData: AppData  = {
        ...data,
        projects: [...data.projects, project]
    };
    updateData(nextData);
  }
  function addClient(client: Client){
    const nextData: AppData = {
      ...data,
      clients: [...data.clients, client]
    };
    updateData(nextData);
  }
  function updateData(nextData: AppData): void {
    setData(nextData);
    if (initialLoad.storageError !== null) {
      return;
    }
    try {
        writeAppData(nextData);
        setSaveError(null);
    } catch (error) {
        console.error(error);
        setSaveError('Не вдалося зберегти зміни. Після перезавантаження вони можуть бути втрачені.');
    }
  }
  return (
    <AppDataContext.Provider value={{ data, addProject, addClient}}>
      {initialLoad.storageError !== null && (
        <p role="alert">{initialLoad.storageError}</p>
      )}
      {saveError !== null && <p role="alert">{saveError}</p>}
      {children}
    </AppDataContext.Provider>
  );
};
