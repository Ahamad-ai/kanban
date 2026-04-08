"use client";

import { createContext, useContext, useReducer, type ReactNode } from "react";
import { Board } from "@/types";
import { initialBoard, generateId } from "@/data/dummy-data";

type Action =
  | { type: "ADD_CARD"; columnId: string; title: string; details: string }
  | { type: "DELETE_CARD"; columnId: string; cardId: string }
  | {
      type: "UPDATE_CARD";
      columnId: string;
      cardId: string;
      title: string;
      details: string;
    }
  | { type: "RENAME_COLUMN"; columnId: string; title: string }
  | {
      type: "MOVE_CARD";
      sourceColumnId: string;
      destinationColumnId: string;
      sourceIndex: number;
      destinationIndex: number;
    };

export function boardReducer(state: Board, action: Action): Board {
  switch (action.type) {
    case "ADD_CARD": {
      return {
        ...state,
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? {
                ...col,
                cards: [
                  ...col.cards,
                  {
                    id: generateId(),
                    title: action.title,
                    details: action.details,
                  },
                ],
              }
            : col
        ),
      };
    }

    case "DELETE_CARD": {
      return {
        ...state,
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? { ...col, cards: col.cards.filter((c) => c.id !== action.cardId) }
            : col
        ),
      };
    }

    case "UPDATE_CARD": {
      return {
        ...state,
        columns: state.columns.map((col) =>
          col.id === action.columnId
            ? {
                ...col,
                cards: col.cards.map((c) =>
                  c.id === action.cardId
                    ? { ...c, title: action.title, details: action.details }
                    : c
                ),
              }
            : col
        ),
      };
    }

    case "RENAME_COLUMN": {
      return {
        ...state,
        columns: state.columns.map((col) =>
          col.id === action.columnId ? { ...col, title: action.title } : col
        ),
      };
    }

    case "MOVE_CARD": {
      const { sourceColumnId, destinationColumnId, sourceIndex, destinationIndex } = action;
      const sourceCol = state.columns.find((c) => c.id === sourceColumnId);
      if (!sourceCol) return state;

      const sourceCards = [...sourceCol.cards];
      const [moved] = sourceCards.splice(sourceIndex, 1);

      if (sourceColumnId === destinationColumnId) {
        sourceCards.splice(destinationIndex, 0, moved);
        return {
          ...state,
          columns: state.columns.map((col) =>
            col.id === sourceColumnId ? { ...col, cards: sourceCards } : col
          ),
        };
      }

      const destCol = state.columns.find((c) => c.id === destinationColumnId);
      if (!destCol) return state;

      const destCards = [...destCol.cards];
      destCards.splice(destinationIndex, 0, moved);

      return {
        ...state,
        columns: state.columns.map((col) => {
          if (col.id === sourceColumnId) return { ...col, cards: sourceCards };
          if (col.id === destinationColumnId) return { ...col, cards: destCards };
          return col;
        }),
      };
    }

    default:
      return state;
  }
}

interface BoardContextValue {
  board: Board;
  dispatch: React.Dispatch<Action>;
}

const BoardContext = createContext<BoardContextValue | null>(null);

export function BoardProvider({ children }: { children: ReactNode }) {
  const [board, dispatch] = useReducer(boardReducer, initialBoard);
  return (
    <BoardContext.Provider value={{ board, dispatch }}>
      {children}
    </BoardContext.Provider>
  );
}

export function useBoard() {
  const ctx = useContext(BoardContext);
  if (!ctx) throw new Error("useBoard must be used within BoardProvider");
  return ctx;
}
