import { Elysia } from "elysia";

const store = new Elysia()
    .state({ visitor: 0 });

const router = new Elysia()
    .use(store)
    .get("/increase", ({ store }) => store.visitor++);

const app = new Elysia()
    .use(router)
    .get("/", ({ store }) => store)
    .listen(Bun.env.PORT);

console.log(`Elysia is running at http://${app.server?.hostname}:${app.server?.port}`);