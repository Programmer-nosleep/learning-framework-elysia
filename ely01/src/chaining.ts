import { Elysia } from "elysia";

const app =new Elysia()
    .state("build", 1)
    .get("/", ({store: { build }}) => build)
    .listen(Bun.env.PORT);

console.log(`Elysia is running at http://${app.server?.hostname}:${app.server?.port}`);