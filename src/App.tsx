import { AddGame } from "./components/AddGame/AddGame";
import { GameCard } from "./components/GameCard/GameCard";
import { useState } from "react";

export interface Game {
  id?: string;
  name: string;
  rating: number;
  review: string;
}

const game1: Game = {
  id: self.crypto.randomUUID(),
  name: "Witcher 3",
  rating: 10,
  review: "Amazing",
};

const game2: Game = {
  id: self.crypto.randomUUID(),
  name: "The Last of Us",
  rating: 10,
  review: "Phenomenal",
};

const game3: Game = {
  id: self.crypto.randomUUID(),
  name: "007 First Light",
  rating: 4,
  review: "Meh",
};

function App() {
  const [listOfGames, setListOfGames] = useState<Game[]>([game1, game2, game3]);

  const addAGame = ({ name, rating, review }: Game) => {
    setListOfGames((prev) => [
      ...prev,
      { id: self.crypto.randomUUID(), name, rating, review },
    ]);
  };
  return (
    <>
      <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
        <div>
          <h1>Games List</h1>
        </div>
        <AddGame addGame={addAGame} />
        <div className="grid grid-cols-2 gap-2">
          {listOfGames.map((el) => (
            <GameCard
              key={el.id}
              name={el.name}
              rating={el.rating}
              review={el.review}
            />
          ))}
        </div>
      </main>
    </>
  );
}

export default App;
