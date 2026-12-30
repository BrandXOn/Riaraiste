import type { GameSpineType } from "./GameSpine.types";
import { useState } from "react";

function GameSpine({
  gameName,
  id,
  rating,
  isPlaystationTheme,
  openCard,
}: GameSpineType) {
  const [isGameCard, setGameCard] = useState<boolean>(false);
  const displayGameCard = (id: string) => {
    setGameCard(!isGameCard);
    openCard(id);
  };
  return (
    <div
      onMouseEnter={() => displayGameCard(id)}
      className={`border-y-12 ${isPlaystationTheme ? "border-blue-600" : "border-gray-400"} flex flex-col items-center justify-center py-3 h-full bg-red-900 rounded-sm transition=[width] duration-200 ${isGameCard ? "w-48" : "w-12"}`}
    >
      <span className="[writing-mode:vertical-rl] rotate-180 font-medium text-2xl bg-red-900">
        {gameName}
      </span>
    </div>
  );
}

export { GameSpine };
