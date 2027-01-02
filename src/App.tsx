import { AddGame } from "./components/AddGame/AddGame";
import { useEffect, useState } from "react";
import { Shelf } from "./components/Shelf/Shelf";
import type { GameListItem, Game } from "./types/Game.types";
import { Taskbar } from "./components/Taskbar/Taskbar";
import { useDebounce } from "./hooks/useDebounce";

function App() {
  const [gamesOnShelf, setGamesOnShelf] = useState<Game[]>([]);
  const [returnedGames, setReturnedGames] = useState<GameListItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedName = useDebounce(searchTerm);

  // Add a game to the shelf (temporary)
  const addAGame = ({ id, name, rating, review }: Game) => {
    setGamesOnShelf((prev) => [...prev, { id, name, rating, review }]);
  };

  // This useEffect runs every time the debouncedName changes.
  useEffect(() => {
    async function callApi() {
      const url = `http://localhost:3000/?search=${debouncedName}`;
      // This is a safety incase the server is down or isn't running.
      try {
        const response = await fetch(url);
        if (!response.ok) return;
        const data = await response.json();
        setReturnedGames(data);
      } catch (err) {
        console.log(err);
      }
    }

    // Check if the debouncedName is populated (not empty)
    // If it is call the api and return the games that match
    // Else set the games list as empty
    if (debouncedName.trim()) {
      callApi();
    } else {
      setReturnedGames([]);
    }
  }, [debouncedName]);

  // This function sets the search term passed from the onChange, it is initiated on every key stroke
  const searchQuery = (gameName: string) => {
    setSearchTerm(gameName);
  };
  return (
    <>
      <Taskbar listOfGames={returnedGames} searchForGame={searchQuery} />
      <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
        <div className="mx-auto max-w-6xl">
          <div>
            <h1>Games List</h1>
          </div>
          <AddGame addGame={addAGame} />
          <Shelf games={gamesOnShelf} />
        </div>
      </main>
    </>
  );
}

export default App;
