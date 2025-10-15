import { Elysia } from "elysia";

const app = new Elysia()
    .state("count", 0)
    .get("/increase", ({store}) => {
        store.count++;
    })
    .get("/", ({ store }) => {
        return store.count;
    })
    .listen(Bun.env.PORT);

console.log(`Elysia is running at http://${app.server?.hostname}:${app.server?.port}`);
