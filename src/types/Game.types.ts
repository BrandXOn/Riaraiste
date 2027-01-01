export interface Game {
  id: string;
  name: string;
  rating: number;
  review: string;
  isPlaystation?: boolean;
}

export interface GameListItem {
  id: number;
  name: string;
}
