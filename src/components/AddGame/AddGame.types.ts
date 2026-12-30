import type { Game } from "../../types/Game.types";

export interface AddGameProps {
  addGame: (game: Game) => void;
}
