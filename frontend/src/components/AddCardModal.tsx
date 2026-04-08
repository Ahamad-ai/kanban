"use client";

import { useState, useRef, useEffect } from "react";
import { useBoard } from "@/context/board-context";

interface AddCardModalProps {
  columnId: string;
  onClose: () => void;
}

export function AddCardModal({ columnId, onClose }: AddCardModalProps) {
  const { dispatch } = useBoard();
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
    titleInputRef.current?.focus();
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch({
      type: "ADD_CARD",
      columnId,
      title: title.trim(),
      details: details.trim(),
    });
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="backdrop:bg-black/50 m-auto rounded-xl border-0 p-0 shadow-2xl w-full max-w-md"
      data-testid="add-card-modal"
    >
      <form onSubmit={handleSubmit} className="p-6">
        <h2 className="text-lg font-bold text-heading mb-4">Add New Card</h2>

        <label className="block mb-3">
          <span className="text-sm font-medium text-gray-text">Title</span>
          <input
            ref={titleInputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Card title"
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-heading outline-none focus:border-green-primary focus:ring-1 focus:ring-green-primary"
            data-testid="card-title-input"
          />
        </label>

        <label className="block mb-5">
          <span className="text-sm font-medium text-gray-text">Details</span>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Optional details"
            rows={3}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-heading outline-none focus:border-green-primary focus:ring-1 focus:ring-green-primary resize-none"
            data-testid="card-details-input"
          />
        </label>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-text hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-orange-accent px-4 py-2 text-sm font-medium text-white hover:bg-orange-accent/90 transition-colors"
            data-testid="add-card-submit"
          >
            Add Card
          </button>
        </div>
      </form>
    </dialog>
  );
}
