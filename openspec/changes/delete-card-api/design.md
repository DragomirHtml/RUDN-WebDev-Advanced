## Контекст

Клиент (React + Vite) уже содержит функцию `deleteCard(id)` в `client/src/api/cards.ts`, отправляющую `DELETE /api/cards/${id}`. Vite-прокси переписывает `/api/*` → `/*` при проксировании на Express (`http://localhost:3001`). Роутер `cardsRouter` уже содержит объявление `DELETE /cards/:id`, но контроллер `remove` использует `res.sendStatus()` (plain-text), а `server/index.ts` не подключает `express.json()` и не имеет корректного middleware для неизвестных маршрутов.

## Минимальные серверные изменения

### 1. `server/index.ts` — middleware и порядок

- Добавить `app.use(express.json())` **до** подключения роутера, чтобы `POST /cards` продолжил парсить `req.body`.
- Перенести middleware «404 Not found» (JSON) **после** `app.use(cardsRouter)` — иначе он перехватит все запросы до роутов.
- Убедиться, что error-middleware `(err, req, res, next)` стоит последним, после middleware 404.

### 2. `server/controllers/cards.controller.ts` — JSON-ответы

- `res.sendStatus(204)` → `res.status(204).send()` (204 без тела, статус корректен).
- `res.sendStatus(404)` → `res.status(404).json({ error: "Card not found" })`.

### 3. `server/services/cards.service.ts` — чистка кода

- Убрать недостижимую строку `return newCards.length !== cards.length;` после первого `return`.

### 4. `server/middlewares/checkCard.ts` — валидация

- Добавить `.trim()` к `req.body.title`, чтобы строка из одних пробелов считалась пустой.

### Что НЕ меняется

- `server/routes/cards.router.ts` — роут `DELETE /cards/:id` уже объявлен.
- `client/src/api/cards.ts` — код клиента не изменяется.
- `client/vite.config.ts` — Vite-прокси работает корректно.
