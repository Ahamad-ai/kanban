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

describe("Card", () => {
  it("renders card titles", () => {
    renderBoard();
    const cards = screen.getAllByTestId("card");
    expect(cards.length).toBeGreaterThanOrEqual(13);
  });

  it("opens edit modal on click", async () => {
    const user = userEvent.setup();
    renderBoard();
    const card = screen.getByText("Research competitor landscape");
    await user.click(card);
    expect(screen.getByTestId("edit-card-modal")).toBeInTheDocument();
  });
});
