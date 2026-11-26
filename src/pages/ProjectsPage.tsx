import { useContext } from "react";
import { AppDataContext } from "../store/AppDataContext";
import type { Project } from "../types/Project";

export const ProjectsPage = () => {

  const context = useContext(AppDataContext);  
  if (context === undefined) {
    throw new Error('ProjectsPage має бути всередині AppDataProvider');
  }
  
  const { data, addProject } = context;
  const handleAddProject = () => {
    const now = new Date().toISOString();
    const newProject: Project = {
      id: crypto.randomUUID(),
      title: 'test-porject',
      clientId: 'practice-client',
      description: 'description',
      status: 'Planning',
      createdAt: now,
      updatedAt: now
    };

    addProject(newProject);
  };
  return <div>

    <button type="button" onClick={handleAddProject}>Add temprorary project</button>
    <p>Кількість проєктів: {data.projects.length}</p>
  </div>
    
  
};
