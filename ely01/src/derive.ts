import { Elysia } from "elysia";

const app = new Elysia()
    .derive(() => ({
        currentTime: () => new Date().toISOString(),
    }))
    .get("/time", ({ currentTime }) => currentTime())
    .listen(Bun.env.PORT);

console.log(`Elysia in port http://${app.server?.hostname}:${app.server?.port}`);