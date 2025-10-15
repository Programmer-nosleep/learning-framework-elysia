import Elysia, { NotFoundError, ValidationError } from "elysia";

const loggerMiddleware = (app: Elysia) => {
    return app.derive(() => {
        console.log("Pesan dari middleware");
    });
};

const app = new Elysia()
    .use(loggerMiddleware)
    .onError(({ code, error, path }) => {
        return {
            status: code,
            body: {
                status: (error as Error) ?? 500,
                path
            }
        };
    })
    .get("/secure", ({ headers }) => {
        if (!headers.authorization) {
            // throw new Error(401, "Unauthorized");
            throw Object.assign(new Error("Unauthorized"), { status: 401 });
        }

        return "Welcome to secure route!";
    })
    .get("/error", () => {
        // throw set.error(500, "Terjadi kesalahan, Internal Server Error");
        throw Object.assign(new Error("Terjadinya kesalahan, Internal Server Error"), { status: 500 });
    })
    .listen(Bun.env.port || 3000);

console.log(`Server is running at http://${app.server?.hostname}:${app.server?.port}`);
