import express, { type Express, type Request, type Response } from "express";
import cors from "cors";

const app: Express = express();
const port = 3000;

var corsOptions = {
  origin: "*",
};

app.get("/", cors(corsOptions), async (req: Request, res: Response) => {
  // Server attempts to access the twitch with authorization tokens held in .env
  const response = await fetch(
    `https://id.twitch.tv/oauth2/token?client_id=${process.env.CLIENT_ID}&client_secret=${process.env.CLIENT_SECRET_KEY}&grant_type=client_credentials`,
    {
      method: "POST",
    },
  );

  // If the response is not ok then send an error status back
  if (!response.ok) {
    res.status(502).send("Can't access IGDB");
    return;
  }
  const data = await response.json();

  // Server attempts to access the IGDB with credentials retrieved from twitch
  const returnGames = await fetch("https://api.igdb.com/v4/games/", {
    method: "POST",
    headers: {
      "Client-ID": process.env.CLIENT_ID,
      Authorization: `Bearer ${data.access_token}`,
    },
    body: `fields name, first_release_date, cover.image_id; search "${req.query.search}"; limit 5;`,
  });

  // If the response is not ok then send an error status back
  if (!returnGames.ok) {
    res.status(502).send("No Games Returned");
    return;
  }

  // else return the games.
  const returnedGames = await returnGames.json();
  res.status(200).send(returnedGames);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
