import type { Project } from './Project';
import type { Client } from './Client';
import type { Task } from './Task';

export interface AppData {
  projects: Project[];
  clients: Client[];
  tasks: Task[];
}