import { Elysia } from "elysia";

const app = new Elysia()
    .get("/id/:id", ({ params: {id} }) => id)
    .get("/id/:id/:name", ({ params: { id, name } }) => id + " " + name)
    .get("/optional/:id?", ({ params: { id } }) => `id ${id ? id : null}`)
    .listen(Bun.env.PORT || 3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);