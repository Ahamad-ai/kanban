"use client";

import { useState, useRef, useEffect } from "react";
import { useBoard } from "@/context/board-context";
import { Card } from "@/types";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";

interface EditCardModalProps {
  card: Card;
  columnId: string;
  onClose: () => void;
}

export function EditCardModal({ card, columnId, onClose }: EditCardModalProps) {
  const { dispatch } = useBoard();
  const [title, setTitle] = useState(card.title);
  const [details, setDetails] = useState(card.details);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch({
      type: "UPDATE_CARD",
      columnId,
      cardId: card.id,
      title: title.trim(),
      details: details.trim(),
    });
    onClose();
  }

  function handleDelete() {
    dispatch({ type: "DELETE_CARD", columnId, cardId: card.id });
    onClose();
  }

  if (showDeleteConfirm) {
    return (
      <ConfirmDeleteModal
        cardTitle={card.title}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteConfirm(false)}
      />
    );
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="backdrop:bg-black/50 m-auto rounded-xl border-0 p-0 shadow-2xl w-full max-w-md"
      data-testid="edit-card-modal"
    >
      <form onSubmit={handleSubmit} className="p-6">
        <h2 className="text-lg font-bold text-heading mb-4">Edit Card</h2>

        <label className="block mb-3">
          <span className="text-sm font-medium text-gray-text">Title</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-heading outline-none focus:border-green-primary focus:ring-1 focus:ring-green-primary"
            data-testid="edit-card-title-input"
          />
        </label>

        <label className="block mb-5">
          <span className="text-sm font-medium text-gray-text">Details</span>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            rows={3}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-heading outline-none focus:border-green-primary focus:ring-1 focus:ring-green-primary resize-none"
            data-testid="edit-card-details-input"
          />
        </label>

        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="rounded-lg px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
            data-testid="delete-card-button"
          >
            Delete
          </button>
          <div className="flex gap-3">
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
              data-testid="edit-card-submit"
            >
              Save
            </button>
          </div>
        </div>
      </form>
    </dialog>
  );
}
