import type { AppData } from "../types/AppData";
import type { Project} from "../types/Project";
import type { Client } from "../types/Client";
import type { Task } from "../types/Task";

const statuses = ['Planning', 'In Progress', 'Review', 'Completed'];
const STORAGE_KEY = 'nova-data';

export function readAppData(): AppData | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) {
      return null;
    }
    const parsed: unknown = JSON.parse(stored);
    if (!isAppData(parsed)) {
      throw new Error('Invalid app data structure');
    }
    return parsed;
  } catch (error) {
    throw new Error('Failed to read app data from local storage.', {
      cause: error,
    });
  }
}

function isAppData(value: unknown): value is AppData {
  if (
    typeof value === 'object' &&
    value !== null &&
    'projects' in value &&
    'clients' in value &&
    'tasks' in value
  ) {
    return (
      Array.isArray(value.projects) && value.projects.every(isProject) &&
      Array.isArray(value.clients) &&
      value.clients.every(isClient) &&
      Array.isArray(value.tasks) &&
      value.tasks.every(isTask)
    );
  }

  return false;
}

function isTask(value: unknown): value is Task {
  if (typeof value === 'object') {
    if (value !== null && 'id' in value && typeof value.id === 'string') {
      if ('projectId' in value && typeof value.projectId === 'string') {
        if ('title' in value && typeof value.title === 'string') {
          if ('completed' in value && typeof value.completed === 'boolean') {
            return true;
          }
        }
      }
    }
  }
  return false;
}

function isClient(value: unknown): value is Client {
  if (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'name' in value &&
    typeof value.name === 'string' &&
    'email' in value &&
    typeof value.email === 'string' &&
    'company' in value &&
    typeof value.company === 'string'
  ) {
    return true;
  } else {
    return false;
  }
}

function isProject(value: unknown): value is Project {
  if (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'title' in value &&
    typeof value.title === 'string' &&
    'clientId' in value &&
    typeof value.clientId === 'string' &&
    'description' in value &&
    typeof value.description === 'string' &&
    'status' in value &&
    typeof value.status === 'string' &&
    statuses.includes(value.status) &&
    'createdAt' in value &&
    typeof value.createdAt === 'string' &&
    'updatedAt' in value &&
    typeof value.updatedAt === 'string'
  ) {
    if ('budget' in value && typeof value.budget !== 'number') {
      return false;
    }
    if ('deadline' in value && typeof value.deadline !== 'string') {
      return false;
    }
    if ('notes' in value && typeof value.notes !== 'string') {
      return false;
    }
    return true;
  }
  return false;
}

export function writeAppData(data: AppData): void{
  try {
    const newData = JSON.stringify(data);
    localStorage.setItem(STORAGE_KEY, newData);
  } catch (error) {
    throw new Error("Failed to save app data to local storage", { cause: error })
  }
}
