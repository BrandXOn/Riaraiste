import type { GameCardType } from "./GameCard.types";
import lastofus from "../../assets/tlou.webp";

function GameCard({ name, rating, review }: GameCardType) {
  return (
    <div
      className={`border-y-12 border-blue-600 flex flex-col items-center justify-center py-3 w-52 h-full bg-red-900 rounded-sm`}
    >
      <img src={lastofus} width={100} height={100} alt="Last of Us" />
      <div className="flex flex-col">
        <div>{name}</div>
        <div>{rating}</div>
        <div>{review}</div>
      </div>
    </div>
  );
}

export { GameCard };
