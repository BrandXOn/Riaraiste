import { useState } from "react";
import type { AddGameProps } from "./AddGame.types";

interface GameForm {
  name: string;
  rating: string;
  review: string;
}

function AddGame({ addGame }: AddGameProps) {
  const [gameDetails, setGameDetails] = useState<GameForm>({
    name: "",
    rating: "",
    review: "",
  });

  const validateDetails = () => {
    if (!gameDetails.rating) return false;

    if (
      !gameDetails.name.trim() ||
      !gameDetails.review.trim() ||
      parseInt(gameDetails.rating) > 10 ||
      parseInt(gameDetails.rating) < 1
    ) {
      return false;
    } else {
      return true;
    }
  };

  const handleSubmit = () => {
    const isValid = validateDetails();
    if (isValid) {
      let convertedRating = Number(gameDetails.rating);
      addGame({ ...gameDetails, rating: convertedRating });
    } else {
      throw Error("This is not a valid input");
    }
  };

  return (
    <div>
      <input
        type="text"
        value={gameDetails.name}
        onChange={(e) =>
          setGameDetails((prev) => ({ ...prev, name: e.target.value }))
        }
      ></input>
      <input
        type="text"
        value={gameDetails.review}
        onChange={(e) =>
          setGameDetails((prev) => ({ ...prev, review: e.target.value }))
        }
      ></input>
      <input
        type="number"
        max={10}
        min={0}
        value={gameDetails.rating}
        onChange={(e) =>
          setGameDetails((prev) => ({
            ...prev,
            rating: e.target.value,
          }))
        }
      ></input>
      <button onClick={() => handleSubmit()}>Add Game</button>
    </div>
  );
}

export { AddGame };
