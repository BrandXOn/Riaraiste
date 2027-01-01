import type { GameListItem } from "../../types/Game.types";

export interface TaskbarTypes {
  listOfGames: GameListItem[];
  searchForGame: (value: string) => void;
}
