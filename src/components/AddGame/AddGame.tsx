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

  const clearForm = () => {
    setGameDetails({ name: "", rating: "", review: "" });
  };

  const validateDetails = () => {
    if (!gameDetails.rating) return false;

    if (
      !gameDetails.name.trim() ||
      !gameDetails.review.trim() ||
      Number(gameDetails.rating) > 10 ||
      Number(gameDetails.rating) < 1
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
      addGame({
        ...gameDetails,
        rating: convertedRating,
        id: self.crypto.randomUUID(),
      });
      clearForm();
    } else {
      alert("There are invalid inputs in the form");
    }
  };

  return (
    <div>
      <label htmlFor="game-name">Game</label>
      <input
        id="game-name"
        type="text"
        value={gameDetails.name}
        onChange={(e) =>
          setGameDetails((prev) => ({ ...prev, name: e.target.value }))
        }
      ></input>
      <label htmlFor="game-review">Review</label>
      <input
        id="game-review"
        type="text"
        value={gameDetails.review}
        onChange={(e) =>
          setGameDetails((prev) => ({ ...prev, review: e.target.value }))
        }
      ></input>
      <label htmlFor="game-rating">Rating</label>
      <input
        id="game-rating"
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
