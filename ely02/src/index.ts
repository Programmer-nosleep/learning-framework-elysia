import { Elysia } from "elysia";

const app = new Elysia()
  .get("/", () => "Hello Elysia")
  .get("/id/1", "Static Path")
  .get("/id/:id", "Dynamic Path")
  .get("/id/*", "Wildcard Path")
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
