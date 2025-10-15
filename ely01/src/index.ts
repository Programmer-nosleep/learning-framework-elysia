import { Elysia } from "elysia";

const app = new Elysia()
  .get("/", () => "Hello, My Elysia :>")
  .listen(Bun.env.PORT);

console.log(`Elysia is running at http://${app.server?.hostname}:${app.server?.port}`);
