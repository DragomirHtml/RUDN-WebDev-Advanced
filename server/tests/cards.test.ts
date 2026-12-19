import { afterAll, beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../app.ts";
import { pool } from "../db/pool.ts";
import { resetDb } from "./resetDb.ts";

beforeEach(resetDb);
afterAll(() => pool.end());

describe("GET /cards", () => {
  it("Возвращает три начальные карточки", async () => {
    const res = await request(app).get("/cards");

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(3);
    expect(res.body).toContainEqual({
      id: "1",
      title: "Спроектировать структуру доски",
      isDone: true,
      isUrgent: false,
    });
  });
});

describe("POST /cards", () => {
  it("Создаёт карточку и добавляет её в список", async () => {
    const title = "Подготовиться к экзамену";
    const res = await request(app).post("/cards").send({ title });

    expect(res.status).toBe(201);
    expect(res.body).toEqual({
      id: expect.any(String),
      title,
      isDone: false,
      isUrgent: false,
    });

    const list = await request(app).get("/cards");
    expect(list.body).toHaveLength(4);
    expect(list.body).toContainEqual(res.body);
  });

  it("Не создаёт карточку без названия", async () => {
    const res = await request(app).post("/cards").send({});

    expect(res.status).toBe(400);
    const list = await request(app).get("/cards");
    expect(list.body).toHaveLength(3);
  });
});

describe("PATCH /cards/:id", () => {
  it("Отмечает карточку выполненной и сохраняет статус", async () => {
    const res = await request(app).patch("/cards/2").send({ isDone: true });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ id: "2", isDone: true });

    const list = await request(app).get("/cards");
    expect(list.body).toContainEqual(res.body);
  });

  it("Возвращает 400, если isDone передан строкой", async () => {
    const res = await request(app).patch("/cards/2").send({ isDone: "true" });
    expect(res.status).toBe(400);
  });

  it("Возвращает 400 при неверном id", async () => {
    const res = await request(app).patch("/cards/abc").send({ isDone: true });
    expect(res.status).toBe(400);
  });

  it("Возвращает 404, если карточки нет", async () => {
    const res = await request(app).patch("/cards/999").send({ isDone: true });
    expect(res.status).toBe(404);
  });
});

describe("DELETE /cards/:id", () => {
  it("Удаляет карточку из списка", async () => {
    const res = await request(app).delete("/cards/2");
    expect(res.status).toBe(204);

    const list = await request(app).get("/cards");
    expect(list.body).toHaveLength(2);
    expect(list.body).not.toContainEqual(expect.objectContaining({ id: "2" }));
  });

  it("Возвращает 400 при неверном id", async () => {
    const res = await request(app).delete("/cards/abc");
    expect(res.status).toBe(400);
  });

  it("Возвращает 404, если карточки нет", async () => {
    const res = await request(app).delete("/cards/999");
    expect(res.status).toBe(404);
  });
});
