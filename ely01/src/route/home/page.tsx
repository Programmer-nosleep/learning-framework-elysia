import { Html } from "@elysiajs/html";
import { PropsWithChildren } from "@kitajs/html";

export default async ({ children }: PropsWithChildren) => {
    return (
        <div class="w-full">
            { children }
        </div>
    );
}