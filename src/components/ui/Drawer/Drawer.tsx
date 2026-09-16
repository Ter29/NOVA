import './Drawer.css'
import { useEffect, useRef, useId } from 'react'
import { Button } from '../Button/Button';
import type { ReactNode } from 'react';

interface DrawerProps {
    open: boolean;
    title: string;
    onClose: () => void;
    children: ReactNode;
}

export const Drawer = ({
    open,
    title,
    onClose,
    children
} : DrawerProps) => {
    const drawerRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const drawer = drawerRef.current;

        if(!drawer) return;

        if(open && !drawer.open){
            drawer.showModal();
        } else if (!open && drawer.open) {
            drawer.close();
        }
    }, [open]);
    const titleId = useId();

    return (
        <dialog
            className='drawer'
            ref={drawerRef}
            aria-labelledby={titleId}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}>
                <h2 id={titleId}>{title}</h2>
                <Button className="drawer__close" variant='secondary' onClick={onClose} autoFocus>
                    Close
                </Button>
                {children}
        </dialog>
    )
}