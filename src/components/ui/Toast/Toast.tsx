import './Toast.css';
import { Button } from '../Button/Button';
import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
  className?: string;
}

export const Toast = ({
  message,
  type,
  onClose,
  className
}: ToastProps) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => {
      clearTimeout(timer);
    }
  }, [onClose]);
  return (
    <div className={`toast toast--${type} ${className ?? ''}`} role={type === 'error' ? 'alert' : 'status'}>
      {message}
      <Button
        type="button"
        variant="secondary"
        onClick={onClose}
        aria-label="Close notification"
      >x</Button>
    </div>
  );
};
