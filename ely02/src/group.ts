// import { Elysia } from "elysia";

// const app = new Elysia()
//     .get("/", "Hello World!")
//     .post("/user/sign-in", "Sign In")
//     .post("/user/sign-up", "Sign Up")
//     .post("/user/profile", "Profile")
//     .listen(Bun.env.PORT || 3000);

// console.log(
//   `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
// );

import { Elysia } from "elysia";

const app = new Elysia()
    .group("/user", (app) => {
        return app
        .get("/", "Hello World!")
        .post("/sign-in", "Sign In")
        .post("/sign-up", "Sign Up")
        .post("/profile", "Profile")
    })
    .listen(Bun.env.PORT || 3000);

const app2 = new Elysia({ prefix: "/user" })
    .post("/sign-in", "Sign In")
    .post("/sign-up", "Sign Up")
    .post("/profile", "Profile")
    .listen(Bun.env.PORT);

console.log(
  `🦊 Elysia is running at ${app2.server?.hostname}:${app2.server?.port}`
);
