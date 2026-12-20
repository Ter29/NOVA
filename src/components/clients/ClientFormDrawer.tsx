import { useState, type SubmitEvent } from 'react';
import { Drawer } from '../ui/Drawer/Drawer';
import { Input } from '../ui/Input/Input';
import { Button } from '../ui/Button/Button';
import type { Client } from '../../types/Client';
import { useAppData } from '../../hooks/useAppData';
import { validateName, validateEmail } from '../../utils/validation';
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

  const { addClient } = useAppData();

  function handleClose() {
    setName('');
    setEmail('');
    setCompany('');
    setNameError(null);
    setEmailError(null);
    setErrorMessage(null);
    onClose();
  }
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const nameValidationError = validateName(name);
    const emailValidationError = validateEmail(email);

    setNameError(nameValidationError);
    setEmailError(emailValidationError);

    if (nameValidationError !== null || emailValidationError !== null) {
      return;
    }
    const newClient: Client = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim(),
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
  }
  return (
    <Drawer open={open} title="Add client" onClose={handleClose}>
      <form onSubmit={handleSubmit} noValidate>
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
