import type { Request, Response } from "express";
import { createCard, deleteCard, getAllCards, toggleCardDone } from "../services/cards.service.ts";

function getCardId(req: Request): number | null {
  const value = req.params.id;
  if (typeof value !== "string" || !/^\d+$/.test(value)) return null;

  const id = Number(value);
  return id > 0 && id <= 2147483647 ? id : null;
}

export async function get(req: Request, res: Response) {
  const { hideDone } = req.query;
  if (hideDone !== undefined && hideDone !== "true" && hideDone !== "false") {
    res.status(400).json({ error: "hideDone должен быть true или false" });
    return;
  }

  const cards = await getAllCards(hideDone === "true");
  res.json(cards);
}

export async function post(req: Request, res: Response) {
  const card = await createCard(req.body.title);
  res.status(201).json(card);
}

export async function remove(req: Request, res: Response) {
  const id = getCardId(req);
  if (id === null) {
    res.sendStatus(400);
    return;
  }

  const deleted = await deleteCard(id);
  if (!deleted) {
    res.status(404).json({ error: "Card not found" });
    return;
  }

  res.status(204).send();
}

export async function toggleDone(req: Request, res: Response) {
  const id = getCardId(req);
  if (id === null) {
    res.sendStatus(400);
    return;
  }

  const card = await toggleCardDone(id, req.body.isDone);
  if (!card) {
    res.status(404).json({ error: "Card not found" });
    return;
  }

  res.json(card);
}
