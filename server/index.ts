import express from "express";
import { cardsRouter } from "./routes/cards.router.ts";

const app = express();
app.use(express.json());
app.use(cardsRouter);

app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
});

app.use((err, req, res, next) => {
    res.status(500).json({ error: "Internal server error" });
});

app.listen(3001);


