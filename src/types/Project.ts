export type ProjectStatus = 'Planning' | 'In Progress' | 'Review' | 'Completed';

export interface Project {
    id: string;
    title: string;
    clientId: string;
    description: string;
    status: ProjectStatus;
    budget?: number;
    deadline?: string;
    createdAt: string;
    updatedAt: string;
    notes?: string;
}

