import { useState } from "react";
import type { ListOfGamesType, TaskbarTypes } from "./Taskbar.types";

function Taskbar({ listOfGames, searchForGame }: TaskbarTypes) {
  return (
    <div className="flex flex-row items-center px-6 justify-between w-full h-21 border-b border-zinc-700 bg-black">
      <div className="text-white font-stretch-125% font-bold text-4xl">
        Riaráiste
      </div>
      <div className="w-[40%]">
        <input
          className="flex flex-row px-3 outline-0 bg-neutral-900 border-2 border-zinc-700 w-full h-10 rounded-lg text-gray-400 font-semibold"
          type="search"
          placeholder="Search for a Game"
          autoComplete="off"
          onChange={(el) => searchForGame(el.target.value)}
        />
        {listOfGames.length > 0 && (
          <div>
            {listOfGames.map((el) => {
              return <div className="text-white">{el.name}</div>;
            })}
          </div>
        )}
      </div>
      <div className="text-orange-500">My Shelf</div>
    </div>
  );
}

export { Taskbar };
