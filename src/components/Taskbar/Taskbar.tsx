import type { TaskbarTypes } from "./Taskbar.types";
import { useState } from "react";

function Taskbar({ listOfGames, searchForGame }: TaskbarTypes) {
  const [listBlur, setListBlur] = useState<boolean>(true);
  return (
    <div className="flex flex-row items-center px-6 justify-between w-full h-21 border-b border-zinc-700 bg-black">
      <div className="text-white font-stretch-125% font-bold text-4xl">
        Riaráiste
      </div>
      <div
        onBlur={(el) => {
          if (el.currentTarget.contains(el.relatedTarget)) {
            // Not triggered when swapping focus between children
            console.log("focus left parent");
          } else {
            setListBlur(true);
          }
        }}
        className="relative w-[40%]"
      >
        <input
          className="flex flex-row px-3 outline-0 bg-neutral-900 border-2 border-zinc-700 w-full h-10 rounded-lg text-gray-400 font-semibold"
          type="search"
          placeholder="Search for a Game"
          autoComplete="off"
          onChange={(el) => searchForGame(el.target.value)}
          onFocus={() => setListBlur(false)}
        />
        {!listBlur && listOfGames.length > 0 && (
          <div>
            <div className="mt-2 border-3 w-full rounded-lg border-zinc-700 absolute flex flex-col">
              {listOfGames.map((el) => {
                let coverArt = el.cover;
                return (
                  <a
                    href="https://example.com"
                    key={el.id}
                    className="flex flex-row border-0 rounded-lg text-white items-center h-22 border-b-3 last:border-b-0 rounded-b-none last:rounded-b-lg border-zinc-700 bg-black focus:bg-zinc-700 focus:rounded-none outline-none"
                    tabIndex={0}
                  >
                    {coverArt && (
                      <img
                        className="object-cover rounded-lg h-18 aspect-3/4 ml-4"
                        src={`https://images.igdb.com/igdb/image/upload/t_cover_small/${coverArt.image_id}.jpg`}
                      />
                    )}
                    <div className="pl-4 grow text-[16px] font-semibold font-stretch-125%">
                      {" "}
                      {el.name}
                    </div>
                    <div className="pr-4 font-semibold text-zinc-400">
                      {el.first_release_date
                        ? new Date(
                            el.first_release_date * 1000,
                          ).getUTCFullYear()
                        : "N/A"}
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
      <div className="text-orange-500">My Shelf</div>
    </div>
  );
}

export { Taskbar };
