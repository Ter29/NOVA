import { createContext } from "react";
import type { AppData } from "../types/AppData";
import type { Project } from "../types/Project";
import type { Client } from "../types/Client";
interface AppDataContextValue {
  addProject: (project: Project) => boolean,
  addClient: (client: Client) => boolean,
  updateProject: (project: Project) => boolean;
  deleteProject: (project: Project) => boolean;
  data: AppData
}
export const AppDataContext =
  createContext<AppDataContextValue  | undefined>(undefined);
