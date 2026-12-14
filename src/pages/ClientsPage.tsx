import { AppDataContext } from '../store/AppDataContext';
import { useContext, useState } from 'react';
import { ClientFormDrawer } from '../components/clients/ClientFormDrawer';
export const ClientsPage = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const context = useContext(AppDataContext);
  if (context === undefined) {
    throw new Error('ClientsPage має бути всередині AppDataProvider');
    }
  const { data } = context;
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
