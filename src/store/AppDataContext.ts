import { createContext } from "react";
import type { AppData } from "../types/AppData";
import type { Project } from "../types/Project";
import type { Client } from "../types/Client";
interface AppDataContextValue {
  addProject: (project: Project) => void,
  addClient: (client: Client) => void,
  data: AppData
}
export const AppDataContext =
  createContext<AppDataContextValue  | undefined>(undefined);
