import type { GameSpineType } from "./GameSpine.types";

function GameSpine({
  gameName,
  id,
  rating,
  isPlaystationTheme,
  openCard,
}: GameSpineType) {
  return (
    <div
      onMouseEnter={() => openCard(id)}
      className={`border-y-12 ${isPlaystationTheme ? "border-blue-600" : "border-gray-400"} flex flex-col items-center justify-center py-3 w-12 h-full bg-red-900 rounded-sm`}
    >
      <span className="[writing-mode:vertical-rl] rotate-180 font-medium text-2xl bg-red-900">
        {gameName}
      </span>
    </div>
  );
}

export { GameSpine };
