import type { GameSpineType } from "./GameSpine.types";
import tlou2 from "../../assets/TLOU2BoxArt.avif";

function GameSpine({
  gameName,
  id,
  gameCard,
  rating,
  isPlaystationTheme,
  openCard,
}: GameSpineType) {
  return (
    <div
      onMouseEnter={() => openCard(id)}
      className={`relative border-y-12 ${isPlaystationTheme ? "border-blue-600" : "border-gray-400"} flex flex-col items-center justify-center py-3 h-full bg-red-900 rounded-sm transition-[width] duration-600 ${gameCard ? "w-56 border-r-12 pr-3" : "w-12"}`}
    >
      {!gameCard ? (
        <>
          <span
            className={`transition duration-600 [writing-mode:vertical-rl] rotate-180 font-medium text-xl`}
          >
            {gameName}
          </span>
          <span className="absolute bottom-3 border w-6 bg-red-500 rounded-4xl text-center">
            {rating}
          </span>
        </>
      ) : (
        <img className="absolute inset-0 h-full w-56" src={tlou2}></img>
      )}
    </div>
  );
}

export { GameSpine };
