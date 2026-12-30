import type { GameCardType } from "./GameCard.types";
import lastofus from "../../assets/tlou.webp";

function GameCard({ name, rating, review, isPlaystation }: GameCardType) {
  return (
    <div
      className={`border-y-12 ${isPlaystation ? "border-blue-600" : "border-gray-400"} flex flex-col items-center justify-center py-3 w-52 h-full bg-red-900 rounded-sm`}
    >
      <div className="flex flex-col">
        <div>{name}</div>
        <div>{rating}</div>
        <div>{review}</div>
      </div>
    </div>
  );
}

export { GameCard };
