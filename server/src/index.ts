import express, { type Express, type Request, type Response } from "express";
import cors from "cors";

const app: Express = express();
const port = 3000;

var corsOptions = {
  origin: "*",
};

app.get("/", cors(corsOptions), async (req: Request, res: Response) => {
  const response = await fetch(
    `https://id.twitch.tv/oauth2/token?client_id=${process.env.CLIENT_ID}&client_secret=${process.env.CLIENT_SECRET_KEY}&grant_type=client_credentials`,
    {
      method: "POST",
    },
  );
  if (!response.ok) {
    return;
  }
  const data = await response.json();

  const returnGames = await fetch("https://api.igdb.com/v4/games/", {
    method: "POST",
    headers: {
      "Client-ID": process.env.CLIENT_ID,
      Authorization: `Bearer ${data.access_token}`,
    },
    body: `fields name, first_release_date, cover.image_id; search "${req.query.search}"; limit 5;`,
  });
  const returnedGames = await returnGames.json();
  console.log(returnedGames);
  res.send(returnedGames);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
