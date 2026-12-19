process.loadEnvFile(".env.test");

const url = new URL(process.env.DATABASE_URL ?? "postgres://localhost");
if (url.pathname !== "/kanban_test" || url.search) {
  throw new Error("Для тестов нужна отдельная база kanban_test");
}
