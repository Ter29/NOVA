import { createContext } from "react";
import type { AppData } from "../types/AppData";
import type { Project } from "../types/Project";
interface AppDataContextValue {
  addProject: (project: Project) => void,
  data: AppData
}
export const AppDataContext =
  createContext<AppDataContextValue  | undefined>(undefined);
