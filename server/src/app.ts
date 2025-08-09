import Fastify from "fastify";
import cors from "@fastify/cors";
import jwt from "@fastify/jwt";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import multipart from "@fastify/multipart";
import { env } from "./config/env";
import healthRoutes from "./routes/health.route";
import authRoutes from "./routes/auth.route";
import documentRoutes from "./routes/document.route";
// ❌ REMOVE this line
// import chunkRoutes from "./routes/chunkRoutes";

export function buildApp() {
  const app = Fastify({ logger: true });

  app.register(cors, { origin: true });
  app.register(multipart, { limits: { fileSize: 20 * 1024 * 1024 } });
  app.register(jwt, { secret: env.JWT_SECRET });

  app.register(swagger, { openapi: { info: { title: "Documind AI API", version: "1.0.0" } } });
  app.register(swaggerUi, { routePrefix: "/docs" });

  app.register(healthRoutes);
  app.register(authRoutes);
  app.register(documentRoutes);
  // ❌ REMOVE this line
  // app.register(chunkRoutes);

  return app;
}
