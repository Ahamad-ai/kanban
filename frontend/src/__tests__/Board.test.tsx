import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BoardProvider } from "@/context/board-context";
import { Board } from "@/components/Board";

describe("Board", () => {
  it("renders the board title", () => {
    render(
      <BoardProvider>
        <Board />
      </BoardProvider>
    );
    expect(screen.getByText("Project Alpha")).toBeInTheDocument();
  });

  it("renders all 5 columns", () => {
    render(
      <BoardProvider>
        <Board />
      </BoardProvider>
    );
    expect(screen.getByText("Backlog")).toBeInTheDocument();
    expect(screen.getByText("To Do")).toBeInTheDocument();
    expect(screen.getByText("In Progress")).toBeInTheDocument();
    expect(screen.getByText("Review")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
  });

  it("renders dummy cards", () => {
    render(
      <BoardProvider>
        <Board />
      </BoardProvider>
    );
    expect(
      screen.getByText("Research competitor landscape")
    ).toBeInTheDocument();
    expect(screen.getByText("Build authentication module")).toBeInTheDocument();
  });
});
