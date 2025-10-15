import { Elysia } from "elysia";

export const exampleRoute = new Elysia()
    .onRequest((request) => {
        console.log(``);
    })
    .get("/example", ({ set }) => {
        const res = "Hello";
        set.headers["Custom-Header"] = "LifeCycle";
        return res.toUpperCase();
    },
    {
        beforeHandle: ({ request }) => {
            console.log(`Local /example Before handling request: ${request.method} ${request.url}`);
        },
        afterHandle: ({ server, request }) => {
            console.log(`Local /example after request handled: ${server?.requestIP(request)}`)
        }
    })