export interface GameSpineType {
  gameName: string;
  id: string;
  gameCard: boolean;
  rating: number;
  isPlaystationTheme: boolean;
  openCard: (id: string) => void;
}
