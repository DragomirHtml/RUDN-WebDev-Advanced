import { afterAll, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../app.ts";
import { pool } from "../db/pool.ts";

afterAll(() => pool.end());

describe("Смоук-тесты", () => {
  it("Сервер отвечает на запрос карточек", async () => {
    const res = await request(app).get("/cards");
    expect(res.status).toBe(200);
  });

  it("Несуществующий маршрут возвращает 404", async () => {
    const res = await request(app).get("/unknown");
    expect(res.status).toBe(404);
  });
});
