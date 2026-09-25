import './Button.css';
import type { ComponentPropsWithoutRef } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant: ButtonVariant;
};

export const Button = ({
  children,
  type = 'button',
  variant = 'primary',
  className = '',
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={`button button--${variant} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
