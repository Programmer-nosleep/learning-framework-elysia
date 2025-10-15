import { Elysia } from "elysia";

const app = new Elysia()
    .get("/", ({ redirect }) => {
        return redirect("http://google.com/");
    })
    .listen(Bun.env.PORT || 3000);

console.log(`Server is running at http://localhost:${app.server?.port}`);