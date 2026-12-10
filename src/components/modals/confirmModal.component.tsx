import { useEffect, useRef } from "react"

interface Props {
    open: boolean
    title: string
    description: string
    type?: 'confirm' | 'delete'
    confirmLabel?: string
    onConfirm: () => void
    onCancel: () => void
    className?: string
}

function ConfirmModal({
    open,
    title,
    type = "delete",
    description,
    confirmLabel = 'Confirm',
    onConfirm,
    onCancel,
    className = '',
}: Props) {

    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();

    }, [open])


    return (<dialog
        ref={dialogRef}
        className={`modal ${className}`}
        aria-labelledby="confirm-modal-title"
        aria-describedby="confirm-modal-description"
        onCancel={(e) => {
            e.preventDefault();
            onCancel();
        }}
    >
        <div className="modal-content">
            <div className="modal-icon">
                <i className="bi bi-exclamation-triangle" aria-hidden="true"></i>
            </div>

            <h2 id="confirm-modal-title">{title}</h2>

            <p id="confirm-modal-description">{description}</p>

            <div className="modal-actions">
                <button
                    type="button"
                    className="btn btn-body"
                    onClick={onCancel}
                    autoFocus
                >Cancel</button>

                <button
                    type="button"
                    className={`btn btn-${type === 'confirm' ? 'primary' : 'error'}`}
                    onClick={onConfirm}
                >
                    {confirmLabel}
                </button>
            </div>
        </div>
    </dialog>);
}

export default ConfirmModal;