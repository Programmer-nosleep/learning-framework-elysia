import { Elysia } from "elysia";

const app = new Elysia()
    .all("/", "Hello")
    .listen(Bun.env.PORT);

console.log(`Server is running at http://${app.server?.hostname}:${app.server?.port}`);