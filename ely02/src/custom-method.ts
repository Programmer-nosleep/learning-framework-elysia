import { Elysia } from "elysia";

const app = new Elysia()
    .get("/get", "wellow")
    .post('/post', "wellow post")
    .route('M-SEARCH', '/m-search', 'msearch connected')
    .listen(Bun.env.PORT);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
