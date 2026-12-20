import { useState } from 'react';
import { ClientFormDrawer } from '../components/clients/ClientFormDrawer';
import { useAppData } from '../hooks/useAppData';
export const ClientsPage = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { data } = useAppData();
  const clients = data.clients.map((client) => {
    const projectCount = data.projects.filter((project) => {
      return project.clientId === client.id;
    }).length;

    return (
      <li key={client.id}>
        Name: {client.name};<br />
        Email: {client.email}; <br />
        Company: {client.company || 'Without company'}
        <br />
        Quantity of projects: {projectCount}
      </li>
    );
  });

  return (
    <>
      <h1>Clients</h1>
      {data.clients.length === 0 ? (
        <p>Клієнтів поки немає</p>
      ) : (
        <ul>{clients}</ul>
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
