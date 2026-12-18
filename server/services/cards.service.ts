import * as cardsRepository from "../repositories/cards.repository.ts";

// Временно, до темы 6: пока входа нет, все карточки создаёт один и тот же пользователь.
// Это id пользователя из seed.sql — после npm run db:reset он всегда равен 1.
const CURRENT_USER_ID = 1;

export async function getAllCards(hideDone: boolean) {
  return cardsRepository.findAll(hideDone);
}

export async function createCard(title: string) {
  return cardsRepository.insert(title, CURRENT_USER_ID);
}

export async function deleteCard(id: number) {
  return cardsRepository.deleteById(id);
}

export async function toggleCardDone(id: number, isDone: boolean) {
  return cardsRepository.setDone(id, isDone);
}
