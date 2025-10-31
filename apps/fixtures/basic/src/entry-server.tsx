// @refresh reload
import { createHandler, defineRequestHandler, StartServer } from "@solidjs/start/server";
import { defineHandler, H3 } from "h3";

const app = new H3();

app.use(
  "/api",
  defineHandler(async () => {
    return { result: "hi from h3" };
  })
);

app.use(
  defineHandler(async event => {
    console.log("h3 middleware", event.url.pathname);
  })
);

app.use(
  defineRequestHandler({
    handler: createHandler(() => (
      <StartServer
        document={({ assets, children, scripts }) => (
          <html lang="en">
            <head>
              <meta charset="utf-8" />
              <meta name="viewport" content="width=device-width, initial-scale=1" />
              <link rel="icon" href="/favicon.ico" />
              {assets}
            </head>
            <body>
              <div id="app">{children}</div>
              {scripts}
            </body>
          </html>
        )}
      />
    )),
    middleware: [
      async (event, next) => {
        console.log("solid middleware", new URL(event.request.url).pathname);
        const result = await next();
        console.log("handler result", result);

        return result;
      }
    ]
  })
);

export default app;
