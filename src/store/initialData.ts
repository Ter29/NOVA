import type { AppData } from '../types/AppData';

export const initialData: AppData = {
  projects: [],
  clients: [
    {
      id: 'practice-client',
      name: 'Тестовий клієнт',
      email: 'client@example.com',
      company: 'Test Company',
    },
  ],
  tasks: [],
};