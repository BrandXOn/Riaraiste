import express, { type Express, type Request, type Response } from "express";
import cors from "cors";

const app: Express = express();
const port = 3000;

var corsOptions = {
  origin: "*",
};

app.get("/", cors(corsOptions), (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
