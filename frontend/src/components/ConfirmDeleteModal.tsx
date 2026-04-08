"use client";

import { useRef, useEffect } from "react";

interface ConfirmDeleteModalProps {
  cardTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDeleteModal({
  cardTitle,
  onConfirm,
  onCancel,
}: ConfirmDeleteModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onCancel}
      onClick={(e) => {
        if (e.target === dialogRef.current) onCancel();
      }}
      className="backdrop:bg-black/50 m-auto rounded-xl border-0 p-0 shadow-2xl w-full max-w-sm"
      data-testid="confirm-delete-modal"
    >
      <div className="p-6">
        <h2 className="text-lg font-bold text-heading mb-2">Delete Card</h2>
        <p className="text-sm text-gray-text mb-5">
          Are you sure you want to delete &ldquo;{cardTitle}&rdquo;? This
          action cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-text hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
            data-testid="confirm-delete-button"
          >
            Delete
          </button>
        </div>
      </div>
    </dialog>
  );
}
