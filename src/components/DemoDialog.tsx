import { useEffect, useRef } from 'react';
import { DemoForm } from '../sections/DemoForm';

/** Book a demo form in a modal popup, opened from every "Book A Demo" button. */
export function DemoDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="demo-dialog"
      aria-labelledby="demo-title"
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop lands on the dialog itself, outside its inner box.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="demo-dialog__inner">
        <button type="button" className="demo-dialog__close" aria-label="Close" onClick={onClose}>
          ×
        </button>
        <DemoForm />
      </div>
    </dialog>
  );
}
