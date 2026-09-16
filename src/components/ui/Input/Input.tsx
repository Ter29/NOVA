import './Input.css'
import type { ComponentPropsWithoutRef } from 'react';

type InputProps = ComponentPropsWithoutRef<'input'> & {
    label: string;
    id: string;
    error?: string;
};

export const Input = ({
  id,
  label,
  error,
  ...props
}: InputProps) => {
  return (
    <div className="input-field">
      <label htmlFor={id}>{label}</label>

      <input
        {...props}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />

      {error && (
        <span id={`${id}-error`} className="input-field__error">
          {error}
        </span>
      )}
    </div>
  );
};