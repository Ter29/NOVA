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
  const newBudget = Number(value);

  if (value.trim() === '') {
    return 'Input budget';
  }
  if (!Number.isFinite(newBudget)) {
    return 'Enter a valid budget';
  }
  if (newBudget < 0) {
    return 'Budget cannot be negative';
  }
  return null;
}
