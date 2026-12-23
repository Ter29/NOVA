import './EmptyState.css';
import type { ReactNode } from 'react';
import { Card } from '../Card/Card';
import { Button } from '../Button/Button';

interface EmptyStateProps {
  title: string;
  description: string;
  icon: ReactNode;
  children?: ReactNode;
  btnTitle: string;
  onCreate: () => void;
}

export const EmptyState = ({
  title,
  description,
  icon,
  children,
  onCreate,
  btnTitle,
}: EmptyStateProps) => {
  return (
    <Card className="empty-state">
      {icon !== undefined && icon !== null && (
        <span className="empty-state__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <h2 className="empty-state__title">{title}</h2>
      <p className="empty-state__description">{description}</p>
      {children !== undefined && (
        <div className="empty-state__details">{children}</div>
      )}
      <Button
        className="empty-state__button"
        type="button"
        variant="primary"
        onClick={onCreate}
      >
        {btnTitle}
      </Button>
    </Card>
  );
};
