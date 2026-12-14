import { AppDataContext } from '../../store/AppDataContext';
import { useContext, useState } from 'react';
import { Drawer } from '../ui/Drawer/Drawer';
import { Input } from '../ui/Input/Input';
import { Button } from '../ui/Button/Button';
import type { Client } from '../../types/Client';
interface ClientFormDrawerProps {
  open: boolean;
  onClose: () => void;
  onCreated?: (client: Client) => void;
}

export const ClientFormDrawer = ({
  open,
  onClose,
  onCreated,
}: ClientFormDrawerProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const context = useContext(AppDataContext);
  if (context === undefined) {
    throw new Error('ClientFormDrawer має бути всередині AppDataProvider');
  }
  const { addClient } = context;

  function handleClose() {
    setName('');
    setEmail('');
    setCompany('');
    setNameError(null);
    setEmailError(null);
    setErrorMessage(null);
    onClose();
  }
  return (
    <Drawer open={open} title="Add client" onClose={handleClose}>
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
          } else if (!isEmailValid) {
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
            company: company.trim(),
          };

          const isSaved = addClient(newClient);

          if (isSaved) {
            if (onCreated) {
              onCreated(newClient);
            }
            handleClose();
          } else {
            setErrorMessage('Failed to add the client. Please try again.');
          }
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
          name="email"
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
        <Button type="button" variant="secondary" onClick={() => handleClose()}>
          Cancel
        </Button>
        {errorMessage && <p role="alert">{errorMessage}</p>}
      </form>
    </Drawer>
  );
};
