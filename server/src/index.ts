import { buildApp } from "./app";
import { env } from "./config/env";

const app = buildApp();

app
  .listen({ port: env.PORT, host: "0.0.0.0" })
  .then(() => {
    console.log(`API running → http://localhost:${env.PORT}`);
    console.log(`Swagger docs → http://localhost:${env.PORT}/docs`);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
