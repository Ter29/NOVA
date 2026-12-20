import type { Client } from '../types/Client';

export function validateName(value: string): string | null {
  const trimmedValue = value.trim();
  if (trimmedValue === '') {
    return 'Name is required';
  }
  return null;
}
export function validateEmail(value: string): string | null {
  const trimmedValue = value.trim();
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue);
  if (trimmedValue === '') {
    return 'Email is required';
  } else if (!isEmailValid) {
    return 'Invalid email address';
  }
  return null;
}
export function validateBudget(value: string): string | null {
  const parsedBudget = Number(value);

  if (value.trim() === '') {
    return 'Budget is required';
  }
  if (!Number.isFinite(parsedBudget)) {
    return 'Enter a valid budget';
  }
  if (parsedBudget < 0) {
    return 'Budget cannot be negative';
  }
  return null;
}
export function validateClient(
  clientId: string,
  clients: Array<Client>,
): string | null {
  if (!clients.some((curr) => curr.id === clientId)) {
    return `Client does not exist.`;
  }
  return null;
}
export function validateDeadline(deadline: string): string | null {
  if (deadline === '') {
    return 'Deadline is required';
  }
  return null;
}
