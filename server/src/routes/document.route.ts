import { FastifyInstance } from "fastify";
import { uploadDocument, getAllDocuments } from "../controllers/document.controller";
import { prisma } from "../config/prisma";

export default async function documentRoutes(fastify: FastifyInstance) {
  // list documents
  fastify.get("/api/documents", getAllDocuments);

  // upload a document (multipart)
  fastify.post("/api/documents/upload", uploadDocument);

  // ✅ chunks endpoint lives here now (single registration)
  fastify.get("/api/chunks/by-document/:documentId", async (request, reply) => {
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
