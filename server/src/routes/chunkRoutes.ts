import { FastifyInstance } from "fastify";
import { prisma } from "../config/prisma";

export default async function chunkRoutes(app: FastifyInstance) {
  // Use a unique path to avoid any duplicate route collisions
  app.get("/api/chunks/by-document/:documentId", async (request, reply) => {
    try {
      const { documentId } = request.params as { documentId: string };
      const chunks = await prisma.chunk.findMany({
        where: { documentId },
        orderBy: { createdAt: "asc" },
      });
      return reply.send(chunks);
    } catch (err) {
      request.log.error(err);
      return reply.code(500).send({ error: "Failed to fetch chunks" });
    }
  });
}
