## Why

После перехода с мок-сервера (json-server) на собственный Express-сервер сломалось удаление карточек: клиент отправляет `DELETE /api/cards/:id`, но сервер отвечает `404` с HTML-страницей вместо JSON. Кнопка удаления на доске перестала работать.

> **Примечание по маршрутизации.** Vite-прокси в `client/vite.config.ts` переписывает путь `/api/*` в `/*` при проксировании на `http://localhost:3001`. Поэтому клиент стучится на `/api/cards/:id`, а Express получает `/cards/:id`. Роутер примонтирован на корень (`app.use(cardsRouter)`), а роут объявлен как `DELETE /cards/:id`.

## What Changes

- Добавляется серверный эндпоинт `DELETE /cards/:id` (Express-маршрут, Vite-прокси переписывает `/api/cards/:id` → `/cards/:id`) для удаления карточки по идентификатору из `req.params.id`
- Успешное удаление возвращает статус `204` без тела ответа
- Удаление несуществующей карточки возвращает `404` с JSON-описанием ошибки
- Запросы на неизвестные адреса возвращают `404` с JSON вместо HTML
- Добавлен глобальный обработчик ошибок с ответом `500` в JSON
- Код клиента не изменяется

## Capabilities

### New Capabilities

_Нет — существующих спецификаций в проекте нет._

### Modified Capabilities

- `board-cards`: добавляется серверная часть удаления карточек — `DELETE /cards/:id`, обработка ошибок и JSON-ответы. Клиентская часть (UI, подтверждение, мутация) уже реализована в тикете KAN-2 и не меняется.

## Impact

- **Клиент:** изменения не требуются — `client/src/api/cards.ts` уже содержит функцию `deleteCard(id)`, отправляющую `DELETE /api/cards/${id}`
- **Сервер:** `server/index.ts` — подключить `express.json()` перед роутерами, добавить middleware для неизвестных путей (JSON 404) и обработчик ошибок (JSON 500); `server/routes/cards.router.ts` — роут `DELETE /cards/:id` уже объявлен; `server/controllers/cards.controller.ts` — исправить `remove` на JSON-ответы (`res.status(204).send()`, `res.status(404).json({ error })`); `server/services/cards.service.ts` — убрать недостижимый код после первого `return`; `server/middlewares/checkCard.ts` — улучшить валидацию (trim пробелов)
- **Зависимости:** новые не требуются
