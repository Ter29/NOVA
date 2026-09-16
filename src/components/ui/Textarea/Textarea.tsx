import './Textarea.css'
import type { ComponentPropsWithoutRef } from 'react';

type TextAreaProps = ComponentPropsWithoutRef<'textarea'> & {
    id: string;
    label: string;
    error? : string;
    resize?: 'none' | 'vertical' | 'horizontal' | 'both';
};

export const Textarea = ({
    id, 
    label,
    error,
    resize = 'vertical',
    className = '',
    ...props
} : TextAreaProps) => {
    return (
        <div className={`textArea-field ${error ? 'textArea-field--error' : ''}`}>
            <label htmlFor={id}>{label}</label>

            <textarea 
                {...props}
                id={id}
                className={`textArea-field__control textArea-field__control--resize-${resize} ${className}`}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined}>
                
            </textarea>
            {error && (
                <span id={`${id}-error`} className="textArea-field__error">
                {error}
                </span>
            )}
        </div>
    )
} 