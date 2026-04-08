"use client";

import { useState, useRef, useEffect } from "react";
import { Droppable } from "@hello-pangea/dnd";
import { useBoard } from "@/context/board-context";
import { Column as ColumnType } from "@/types";
import { CardItem } from "./Card";
import { AddCardModal } from "./AddCardModal";

interface ColumnProps {
  column: ColumnType;
}

export function Column({ column }: ColumnProps) {
  const { dispatch } = useBoard();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(column.title);
  const [showAddModal, setShowAddModal] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) inputRef.current?.select();
  }, [isEditing]);

  function handleTitleSubmit() {
    const trimmed = title.trim();
    if (trimmed && trimmed !== column.title) {
      dispatch({ type: "RENAME_COLUMN", columnId: column.id, title: trimmed });
    } else {
      setTitle(column.title);
    }
    setIsEditing(false);
  }

  return (
    <>
      <div className="flex w-72 shrink-0 flex-col rounded-xl bg-column-bg">
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          {isEditing ? (
            <input
              ref={inputRef}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={handleTitleSubmit}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleTitleSubmit();
                if (e.key === "Escape") {
                  setTitle(column.title);
                  setIsEditing(false);
                }
              }}
              className="w-full rounded border border-green-primary px-2 py-0.5 text-sm font-semibold text-heading outline-none"
              data-testid="column-title-input"
            />
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="text-sm font-semibold uppercase tracking-wide text-heading hover:text-green-primary transition-colors cursor-text"
              data-testid="column-title"
            >
              {column.title}
            </button>
          )}
          <span className="ml-2 rounded-full bg-green-primary/15 px-2 py-0.5 text-xs font-medium text-green-primary">
            {column.cards.length}
          </span>
        </div>

        <Droppable droppableId={column.id}>
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={`flex-1 space-y-2 overflow-y-auto px-3 py-2 transition-colors ${
                snapshot.isDraggingOver ? "bg-green-primary/10 rounded-lg" : ""
              }`}
              style={{ minHeight: 60 }}
            >
              {column.cards.length === 0 && !snapshot.isDraggingOver && (
                <p className="py-4 text-center text-sm italic text-gray-text">
                  No cards yet
                </p>
              )}
              {column.cards.map((card, index) => (
                <CardItem
                  key={card.id}
                  card={card}
                  index={index}
                  columnId={column.id}
                />
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>

        <div className="px-3 pb-3 pt-1">
          <button
            onClick={() => setShowAddModal(true)}
            className="w-full rounded-lg border-2 border-dashed border-gray-300 py-2 text-sm font-medium text-gray-text hover:border-orange-accent hover:text-orange-accent transition-colors"
            data-testid="add-card-button"
          >
            + Add Card
          </button>
        </div>
      </div>

      {showAddModal && (
        <AddCardModal
          columnId={column.id}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </>
  );
}
