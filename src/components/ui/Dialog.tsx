"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { X } from "lucide-react";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
}

function Dialog({
  open,
  onClose,
  title,
  description,
  children,
}: DialogProps) {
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

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      className="w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-[#FCFBF8] p-0 text-[#343B35] shadow-xl backdrop:bg-black/40"
    >
      <div className="flex items-start justify-between border-b border-[#E7E5DF] p-5">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold">{title}</h2>

          {description && (
            <p className="text-sm text-[#858B85]">{description}</p>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="rounded-lg p-2 transition hover:bg-[#EEECE8]"
        >
          <X size={18} />
        </button>
      </div>

      <div className="p-5">{children}</div>
    </dialog>
  );
}

export default Dialog;
