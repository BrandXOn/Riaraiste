import "./App.css";

interface Game {
  id: number;
  name: string;
  rating: number;
  review: string;
}

const game1: Game = {
  id: 1,
  name: "Witcher 3",
  rating: 10,
  review: "Amazing",
};

const game2: Game = {
  id: 2,
  name: "The Last of Us",
  rating: 10,
  review: "Phenomenal",
};

const game3: Game = {
  id: 3,
  name: "007 First Light",
  rating: 4,
  review: "Meh",
};

function App() {
  let arrayOfGames: Game[] = [game1, game2, game3];
  return (
    <>
      <section id="center">
        <div>
          <h1>Games List</h1>
        </div>
        <div>
          {arrayOfGames.map((el) => (
            <div key={el.id}>{`${el.name} - ${el.rating} - ${el.review}`}</div>
          ))}
        </div>
      </section>
    </>
  );
}

export default App;
