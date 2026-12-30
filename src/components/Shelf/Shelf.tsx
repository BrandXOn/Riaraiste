import { GameSpine } from "../GameSpine/GameSpine";
import type { ShelfTypes } from "./Shelf.types";
import type { Game } from "../../App";
import { useState } from "react";
import { GameCard } from "../GameCard/GameCard";

function Shelf({ games }: ShelfTypes) {
  const [openGame, setOpenGame] = useState<Game | null>(null);

  const onOpen = (id: string) => {
    const openGameTemp = games.find((game) => game.id === id);
    setOpenGame(openGameTemp!);
    console.log(openGameTemp?.name);
  };
  return (
    <div
      onMouseLeave={() => setOpenGame(null)}
      className="flex items-end gap-1 h-80 border-b-8 border-zinc-800"
    >
      {games.map((el) => {
        if (el.id === openGame?.id) return <GameCard />;
        return (
          <GameSpine
            gameName={el.name}
            key={el.id}
            id={el.id!}
            isPlaystationTheme={el.isPlaystation || false}
            rating={el.rating}
            openCard={onOpen}
          />
        );
      })}
    </div>
  );
}

export { Shelf };
