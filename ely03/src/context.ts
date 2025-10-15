import { Elysia } from "elysia";

const app = new Elysia()
    .get("/", "hello")
    .get("/context", (context) => console.log(context.request.url))
    .listen(Bun.env.PORT || 3000)

console.log(`Server is running at http://${app.server?.hostname}:${app.server?.port}`);
