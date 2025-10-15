import { Elysia } from "elysia";

const app = new Elysia()
    .get("/", ({ set }) => {
        set.headers = { "X-Teaport": "true" };
        set.status = 413;

        throw Object.assign(new Error("Request Entity Too Large"), { status: 413 });
    })
    .listen(Bun.env.PORT || 3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);