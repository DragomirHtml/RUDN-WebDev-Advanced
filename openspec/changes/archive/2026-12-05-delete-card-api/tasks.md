## Tasks

### 1. Подключить `express.json()` до роутера

**Файл:** `server/index.ts`

Добавить `app.use(express.json())` перед `app.use(cardsRouter)`. Это необходимо для работы `POST /cards` (парсинг `req.body.title`).

**Проверка:** `POST /cards` с JSON-телом создаёт карточку; без `express.json()` `req.body.title` будет `undefined`.

---

### 2. Исправить `remove` на JSON-ответы

**Файл:** `server/controllers/cards.controller.ts`

Заменить `res.sendStatus(204)` на `res.status(204).send()`.
Заменить `res.sendStatus(404)` на `res.status(404).json({ error: "Card not found" })`.

**Проверка:** `DELETE /cards/<id>` для существующей карточки → 204 без тела; для несуществующей → 404 с JSON `{"error":"Card not found"}`.

---

### 3. Перенести middleware 404 после роутера

**Файл:** `server/index.ts`

Переместить middleware с `res.status(404).json({ error: "Not found" })` **после** `app.use(cardsRouter)`. Сейчас он стоит до роутера и перехватывает все запросы.

**Проверка:** `GET /cards` возвращает карточки; `GET /nonexistent` возвращает JSON `{"error":"Not found"}` со статусом 404.

---

### 4. Убрать недостижимый код в `deleteCard`

**Файл:** `server/services/cards.service.ts`

Удалить строку `return newCards.length !== cards.length;` после первого `return`.

**Проверка:** файл компилируется, логика `deleteCard` не изменилась (возвращает `true`/`false` по результату фильтрации).

---

### 5. Улучшить валидацию в `checkCard`

**Файл:** `server/middlewares/checkCard.ts`

Добавить `.trim()` к проверке `req.body.title`, чтобы строка из одних пробелов считалась пустой.

**Проверка:** `POST /cards` с `{"title": "   "}` → 400; с `{"title": "  Task  "}` → 201 и карточка с title `"  Task  "`.

---

### 6. Проверить порядок error-middleware

**Файл:** `server/index.ts`

Убедиться, что error-middleware с 4 параметрами `(err, req, res, next)` стоит последним в файле, после всех роутов и middleware 404.

**Проверка:** middleware с 4 параметрами распознаётся Express как error-handler. При выбрасывании исключения в любом роуте возвращается `500` с JSON `{"error":"Internal server error"}`.
