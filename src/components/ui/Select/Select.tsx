import './Select.css'
import type { ComponentPropsWithoutRef } from 'react';

type SelectProps = ComponentPropsWithoutRef<'select'> & {
    label: string;
    id: string;
    error?: string;
}

export const Select = ({
    id,
    label,
    error,
    children,
    ...props
} : SelectProps) => {
    return (
        <div className='select-field'>
            <label htmlFor={id}>{label}</label>

            <select 
                {...props}
                id={id}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined}
            >
                {children}
            </select>
            {error && (
                <span id={`${id}-error`} className="select-field__error">
                    {error}
                </span>
            )}
        </div>
    )
}