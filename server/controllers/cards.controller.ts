import { createCard, deleteCard, getAllCards } from "../services/cards.service.ts";
 import type{Request, Response } from 'express';

 export async function get(req: Request, res: Response) {
      const ourCards = await getAllCards();
  
      res.json(ourCards);
 }


 export async function post(req: Request, res: Response){
   const title = req.body.title;
   const newCard = await createCard(title);
 
   res.status(201).json(newCard);
 }


export async function remove(req: Request, res: Response) {
    const id = req.query.id?.toString();

    if (!id) {
        res.sendStatus(400);
        return;
    }

    const isDeleted = await deleteCard(Number(id));

    if (!isDeleted) {
        res.sendStatus(404);
    } else {
        res.sendStatus(204);
    }
}