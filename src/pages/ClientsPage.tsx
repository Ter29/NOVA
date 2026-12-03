import { AppDataContext } from '../store/AppDataContext';
import { useContext, useState } from 'react';
import { Drawer } from '../components/ui/Drawer/Drawer';
import { Input } from '../components/ui/Input/Input';
import { Button } from '../components/ui/Button/Button';
import type { Client } from '../types/Client';
export const ClientsPage = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const context = useContext(AppDataContext);
  if (context === undefined) {
    throw new Error('ClientsPage має бути всередині AppDataProvider');
  }

  
  
  const { data, addClient } = context;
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
          setNameError(null);
          setEmailError(null);
        }}
      >
        New Client
      </button>
      <Drawer
        open={isDrawerOpen}
        title="Add client"
        onClose={() => setIsDrawerOpen(false)}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const trimmedName = name.trim();
            const trimmedEmail = email.trim();
            const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
            if (trimmedName === '') {
              setNameError('Input client name!');
            } else {
              setNameError(null);
            }
            if (trimmedEmail === '') {
              setEmailError('Input email!');
            } else if(!isEmailValid){
              setEmailError('Input email correctly!');
            } else {
              setEmailError(null);
            }
            if (trimmedEmail === '' || trimmedName === '' || !isEmailValid) {
              return;
            }
            const newClient: Client = {
              id: crypto.randomUUID(),
              name: trimmedName,
              email: trimmedEmail,
              company: company.trim()
            }
            addClient(newClient);
            setCompany('');
            setName('');
            setEmail('');
            setIsDrawerOpen(false);
          }}
          noValidate
        >
          <Input
            id="new-client-name"
            label="Name"
            value={name}
            onChange={(event) => {
              const text = event.target.value;
              setName(text);
              if (nameError !== null && text.trim() !== '') {
                setNameError(null);
              }
            }}
            error={nameError ?? undefined}
          ></Input>
          <Input
            id="new-client-email"
            name='email'
            label="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            required
            error={emailError ?? undefined}
          ></Input>
          <Input
            id="new-client-company"
            label="Company"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
          ></Input>
          <Button type="submit" variant="primary">
            Save
          </Button>
        </form>
      </Drawer>
    </>
  );
};
