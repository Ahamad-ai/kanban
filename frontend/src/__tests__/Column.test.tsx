import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BoardProvider } from "@/context/board-context";
import { Board } from "@/components/Board";

function renderBoard() {
  return render(
    <BoardProvider>
      <Board />
    </BoardProvider>
  );
}

describe("Column", () => {
  it("shows card count badge", () => {
    renderBoard();
    const badges = screen.getAllByText("3");
    expect(badges.length).toBeGreaterThanOrEqual(1);
  });

  it("shows add card button", () => {
    renderBoard();
    const buttons = screen.getAllByTestId("add-card-button");
    expect(buttons).toHaveLength(5);
  });

  it("allows renaming a column via click", async () => {
    const user = userEvent.setup();
    renderBoard();
    const columnTitle = screen.getByText("Backlog");
    await user.click(columnTitle);
    const input = screen.getByTestId("column-title-input");
    expect(input).toBeInTheDocument();
  });
});
