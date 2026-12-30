import type { GameCardType } from "./GameCard.types";

function GameCard({ name, rating, review }: GameCardType) {
  return (
    <div>
      <div>{name}</div>
      <div>{rating}</div>
      <div>{review}</div>
    </div>
  );
}

export { GameCard };
