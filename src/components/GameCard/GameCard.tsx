import type { GameCardType } from "./GameCard.types";
import lastofus from "../../assets/tlou.webp";

function GameCard({ name, rating, review }: GameCardType) {
  return (
    <div className="flex flex-row gap-4 border-2 border-red-200 rounded-2xl">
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
