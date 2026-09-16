import './Checkbox.css'
import type { ComponentPropsWithoutRef } from 'react';

type CheckboxProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'> & {
  id: string;
  label: string;
};

export const Checkbox = ({
    id,
    label,
    ...props
} : CheckboxProps) => {
    return (
        <div className='checkbox-field'>
            <input {...props} id={id} type="checkbox" />
            <label htmlFor={id}>{label}</label>
        </div>
    )
} 