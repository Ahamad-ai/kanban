"use client";

import { BoardProvider } from "@/context/board-context";
import { Board } from "@/components/Board";

export default function Home() {
  return (
    <BoardProvider>
      <main className="h-full">
        <Board />
      </main>
    </BoardProvider>
  );
}
