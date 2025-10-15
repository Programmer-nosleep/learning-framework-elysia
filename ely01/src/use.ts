import { Elysia } from "elysia";

const test = new Elysia()
    .get("/test", () => "test!");

const app = new Elysia()
    .use(test)
    .get("/", () => "Hell")
    .listen(Bun.env.PORT);

console.log(`Elysia is running at http://${app.server?.hostname}:${app.server?.port}`)