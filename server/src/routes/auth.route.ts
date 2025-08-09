import { FastifyInstance } from "fastify";
import { login, register } from "../controllers/auth.controller";

export default async function authRoutes(app: FastifyInstance) {
  app.post("/api/auth/register", register);
  app.post("/api/auth/login", login);
}
