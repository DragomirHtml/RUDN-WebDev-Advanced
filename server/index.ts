import express from "express";
import { cardsRouter } from "./routes/cards.router.ts";
import { pool } from "./db/pool.ts";

const app = express();
app.use(cardsRouter);

const check = await pool.query("SELECT count(*) FROM cards");
console.log("Карточек в базе:", check.rows[0].count);

app.listen(3001);


