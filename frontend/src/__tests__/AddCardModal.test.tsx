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

describe("AddCardModal", () => {
  it("opens when add card button is clicked", async () => {
    const user = userEvent.setup();
    renderBoard();
    const addButtons = screen.getAllByTestId("add-card-button");
    await user.click(addButtons[0]);
    expect(screen.getByTestId("add-card-modal")).toBeInTheDocument();
    expect(screen.getByText("Add New Card")).toBeInTheDocument();
  });

  it("adds a card when form is submitted", async () => {
    const user = userEvent.setup();
    renderBoard();
    const addButtons = screen.getAllByTestId("add-card-button");
    await user.click(addButtons[0]);

    const titleInput = screen.getByTestId("card-title-input");
    const detailsInput = screen.getByTestId("card-details-input");

    await user.type(titleInput, "Brand new task");
    await user.type(detailsInput, "Some details");
    await user.click(screen.getByTestId("add-card-submit"));

    expect(screen.getByText("Brand new task")).toBeInTheDocument();
  });
});
