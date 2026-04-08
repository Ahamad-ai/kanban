"use client";

import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import { useBoard } from "@/context/board-context";
import { Column } from "./Column";

export function Board() {
  const { board, dispatch } = useBoard();

  function handleDragEnd(result: DropResult) {
    const { source, destination } = result;
    if (!destination) return;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;

    dispatch({
      type: "MOVE_CARD",
      sourceColumnId: source.droppableId,
      destinationColumnId: destination.droppableId,
      sourceIndex: source.index,
      destinationIndex: destination.index,
    });
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex shrink-0 items-center px-8 py-5">
        <h1 className="text-2xl font-bold text-heading">{board.title}</h1>
      </header>
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex flex-1 gap-5 overflow-x-auto px-8 pb-8">
          {board.columns.map((column) => (
            <Column key={column.id} column={column} />
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
