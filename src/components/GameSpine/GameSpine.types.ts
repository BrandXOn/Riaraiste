export interface GameSpineType {
  gameName: string;
  id: string;
  rating: number;
  isPlaystationTheme: boolean;
  openCard: (id: string) => void;
}
