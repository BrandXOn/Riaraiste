import { GameSpine } from "../GameSpine/GameSpine";
import type { ShelfTypes } from "./Shelf.types";

function Shelf({ games }: ShelfTypes) {
  return (
    <div className="flex items-end gap-1 h-80 border-b-8 border-zinc-800">
      {games.map((el) => {
        return (
          <GameSpine
            gameName={el.name}
            key={el.id}
            id={el.id}
            isPlaystationTheme={el.isPlaystation || false}
            rating={el.rating}
          />
        );
      })}
    </div>
  );
}

export { Shelf };
