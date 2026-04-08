import { describe, it, expect } from "vitest";
import { boardReducer } from "@/context/board-context";
import { Board } from "@/types";

function createTestBoard(): Board {
  return {
    title: "Test Board",
    columns: [
      {
        id: "col-1",
        title: "To Do",
        cards: [
          { id: "card-1", title: "Task 1", details: "Details 1" },
          { id: "card-2", title: "Task 2", details: "Details 2" },
        ],
      },
      {
        id: "col-2",
        title: "Done",
        cards: [{ id: "card-3", title: "Task 3", details: "Details 3" }],
      },
    ],
  };
}

describe("boardReducer", () => {
  it("adds a card to a column", () => {
    const state = createTestBoard();
    const result = boardReducer(state, {
      type: "ADD_CARD",
      columnId: "col-1",
      title: "New Task",
      details: "New details",
    });
    expect(result.columns[0].cards).toHaveLength(3);
    expect(result.columns[0].cards[2].title).toBe("New Task");
    expect(result.columns[0].cards[2].details).toBe("New details");
  });

  it("deletes a card from a column", () => {
    const state = createTestBoard();
    const result = boardReducer(state, {
      type: "DELETE_CARD",
      columnId: "col-1",
      cardId: "card-1",
    });
    expect(result.columns[0].cards).toHaveLength(1);
    expect(result.columns[0].cards[0].id).toBe("card-2");
  });

  it("updates a card", () => {
    const state = createTestBoard();
    const result = boardReducer(state, {
      type: "UPDATE_CARD",
      columnId: "col-1",
      cardId: "card-1",
      title: "Updated",
      details: "Updated details",
    });
    expect(result.columns[0].cards[0].title).toBe("Updated");
    expect(result.columns[0].cards[0].details).toBe("Updated details");
  });

  it("renames a column", () => {
    const state = createTestBoard();
    const result = boardReducer(state, {
      type: "RENAME_COLUMN",
      columnId: "col-1",
      title: "In Progress",
    });
    expect(result.columns[0].title).toBe("In Progress");
  });

  it("moves a card within the same column", () => {
    const state = createTestBoard();
    const result = boardReducer(state, {
      type: "MOVE_CARD",
      sourceColumnId: "col-1",
      destinationColumnId: "col-1",
      sourceIndex: 0,
      destinationIndex: 1,
    });
    expect(result.columns[0].cards[0].id).toBe("card-2");
    expect(result.columns[0].cards[1].id).toBe("card-1");
  });

  it("moves a card between columns", () => {
    const state = createTestBoard();
    const result = boardReducer(state, {
      type: "MOVE_CARD",
      sourceColumnId: "col-1",
      destinationColumnId: "col-2",
      sourceIndex: 0,
      destinationIndex: 0,
    });
    expect(result.columns[0].cards).toHaveLength(1);
    expect(result.columns[1].cards).toHaveLength(2);
    expect(result.columns[1].cards[0].id).toBe("card-1");
  });

  it("returns state unchanged for invalid source column", () => {
    const state = createTestBoard();
    const result = boardReducer(state, {
      type: "MOVE_CARD",
      sourceColumnId: "nonexistent",
      destinationColumnId: "col-2",
      sourceIndex: 0,
      destinationIndex: 0,
    });
    expect(result).toBe(state);
  });
});
