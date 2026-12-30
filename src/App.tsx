import { AddGame } from "./components/AddGame/AddGame";
import { useState } from "react";
import { Shelf } from "./components/Shelf/Shelf";
import type { Game } from "./types/Game.types";

function App() {
  const [listOfGames, setListOfGames] = useState<Game[]>([]);

  const addAGame = ({ id, name, rating, review }: Game) => {
    setListOfGames((prev) => [...prev, { id, name, rating, review }]);
  };
  return (
    <>
      <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
        <div className="mx-auto max-w-6xl">
          <div>
            <h1>Games List</h1>
          </div>
          <AddGame addGame={addAGame} />
          <Shelf games={listOfGames} />
        </div>
      </main>
    </>
  );
}

export default App;
