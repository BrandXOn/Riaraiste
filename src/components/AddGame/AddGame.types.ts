import type { Game } from "../../App";

export type AddGameType = Omit<Game, "id">;

export interface AddGameProps {
  addGame: (game: AddGameType) => void;
}
