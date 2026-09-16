import './Card.css'
import type { ComponentPropsWithoutRef } from 'react'

type CardProps = ComponentPropsWithoutRef<'div'>;

export const Card = ({
    children,
    className = '',
    ...props
}: CardProps) =>{
    return(
        <div className={`card ${className}`} {...props}>
            {children}
        </div>
    );
}