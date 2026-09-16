import './ConfirmDialog.css'
import { useEffect, useId, useRef } from 'react';
import { Button } from '../Button/Button';
interface ConfirmDialogProps {
    open: boolean;
    title: string;
    description: string;
    onConfirm: () =>void;
    onClose: () => void;
}

export const ConfirmDialog = ({
    open,
    title,
    description,
    onConfirm,
    onClose
} : ConfirmDialogProps ) => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (open && !dialog.open) {
            dialog.showModal();
        } else if (!open && dialog.open) {
            dialog.close();
        }
        }, [open]);
    const titleId = useId();
    const descriptionId = useId();
    return (
        <dialog
            className="confirm-dialog"
            ref={dialogRef}
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
        >
            <h2 id={titleId}>{title}</h2>
            <p id={descriptionId}>{description}</p>
            <div className="confirm-dialog__actions">
                <Button variant='secondary' onClick={onClose} autoFocus>
                    Cancel
                </Button>
                <Button variant='danger' onClick={onConfirm}>
                    Accept
                </Button>
            </div>
            
        </dialog>
    );
}