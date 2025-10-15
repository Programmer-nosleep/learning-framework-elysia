import { Html } from "@elysiajs/html";
import { PropsWithChildren } from "@kitajs/html";

export default ({ children }: PropsWithChildren) => {
   return (
    <html lang="en">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <link rel="stylesheet" href="/index.css" />
            <title>Portofolio</title>
        </head>
        <body>{children}</body>
    </html>
   ); 
}
