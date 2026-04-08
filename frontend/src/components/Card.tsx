"use client";

import { useState } from "react";
import { Draggable } from "@hello-pangea/dnd";
import { Card } from "@/types";
import { EditCardModal } from "./EditCardModal";

interface CardItemProps {
  card: Card;
  index: number;
  columnId: string;
}

export function CardItem({ card, index, columnId }: CardItemProps) {
  const [showEditModal, setShowEditModal] = useState(false);

  return (
    <>
      <Draggable draggableId={card.id} index={index}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            onClick={() => setShowEditModal(true)}
            className={`group cursor-pointer rounded-lg border border-gray-200 bg-card-bg p-3 shadow-sm transition-shadow hover:shadow-md ${
              snapshot.isDragging
                ? "shadow-lg ring-2 ring-green-primary/40 rotate-2"
                : ""
            }`}
            data-testid="card"
          >
            <h3 className="text-sm font-medium text-heading">{card.title}</h3>
            {card.details && (
              <p className="mt-1 line-clamp-2 text-xs text-gray-text">
                {card.details}
              </p>
            )}
          </div>
        )}
      </Draggable>

      {showEditModal && (
        <EditCardModal
          card={card}
          columnId={columnId}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </>
  );
}
