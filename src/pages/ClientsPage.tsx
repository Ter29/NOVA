import { useState } from 'react';
import { ClientFormDrawer } from '../components/clients/ClientFormDrawer';
import { useAppData } from '../hooks/useAppData';
export const ClientsPage = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { data } = useAppData();
  const clientItems = data.clients.map((client) => {
    const projectCount = data.projects.filter((project) => {
      return project.clientId === client.id;
    }).length;

    return (
      <li key={client.id}>
        Name: {client.name};<br />
        Email: {client.email}; <br />
        Company: {client.company || 'Without company'}
        <br />
        Number of projects: {projectCount}
      </li>
    );
  });

  return (
    <>
      <h1>Clients</h1>
      {data.clients.length === 0 ? (
        <p>No clients yet</p>
      ) : (
        <ul>{clientItems}</ul>
      )}
      <button
        type="button"
        onClick={() => {
          setIsDrawerOpen(true);
        }}
      >
        New Client
      </button>
      <ClientFormDrawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </>
  );
};
