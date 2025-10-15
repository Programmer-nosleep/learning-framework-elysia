import { Elysia, t } from "elysia";

const app = new Elysia()
    .get("/", "Hello")
    .post(
        "/submit-form",
        ({ body, set }) => {
            set.status = 200;

            return {
                message: "Form submitted successfully",
                data: {
                    name: body.name,
                    age: body.age
                }
            };
        },
        {
            body: t.Object({
                name: t.String({
                    minLength: 8,
                    maxLength: 12,
                    error: "Name must be between 8 and 12 characters"
                }),
                age: t.Number({
                    minimum: 10,
                    maximum: 100,
                    error: "Age must be between 10 and 100"
                })
            })
        }
    )
    .onError(({ code, error }) => {
        if (code === "VALIDATION") {
            return {
                message: error.message,
                data: null
            };
        }

        return {
            message: "Internal server error",
            error: 'message' in error ? error.message : String(error)
        };
    })
    .listen(Bun.env.PORT || 3000);

console.log(`Server is running at http://localhost:3000`);
