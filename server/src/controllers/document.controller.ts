import { FastifyReply, FastifyRequest } from "fastify";
import "@fastify/multipart";
import { prisma } from "../config/prisma";
import fs from "fs";
import path from "path";
import pdfParse from "pdf-parse";
import mammoth from "mammoth";
import { chunkText } from "../utils/chunk";

export const uploadDocument = async (req: FastifyRequest, reply: FastifyReply) => {
  try {
    const file = await (req as any).file();
    if (!file) return reply.code(400).send({ error: "No file uploaded" });

    const uploadDir = path.join(process.cwd(), "uploads");
    await fs.promises.mkdir(uploadDir, { recursive: true });

    const storedName = `${Date.now()}_${file.filename}`;
    const filePath = path.join(uploadDir, storedName);
    const buffer = await file.toBuffer();
    await fs.promises.writeFile(filePath, buffer);

    const doc = await prisma.document.create({
      data: {
        filename: file.filename,
        storedName,
        filepath: filePath,
        mimetype: file.mimetype || "application/octet-stream",
        size: buffer.length,
      },
    });

    let text = "";
    const mt = (file.mimetype || "").toLowerCase();

    if (mt.includes("pdf")) {
      const parsed = await pdfParse(buffer);
      text = parsed.text || "";
    } else if (mt.includes("wordprocessingml.document") || file.filename.endsWith(".docx")) {
      const res = await mammoth.extractRawText({ buffer });
      text = res.value || "";
    } else if (mt.includes("text") || file.filename.endsWith(".txt")) {
      text = buffer.toString("utf-8");
    }

    let chunkCount = 0;
    if (text.trim()) {
      const pieces = chunkText(text, 800, 100);
      if (pieces.length) {
        const created = await prisma.chunk.createMany({
          data: pieces.map((content) => ({ content, documentId: doc.id })),
        });
        chunkCount = created.count;
      }
    }

    return reply.code(201).send({ message: "Document uploaded", document: doc, chunkCount });
  } catch (err) {
    console.error(err);
    return reply.code(500).send({ error: "Failed to upload document" });
  }
};

export const getAllDocuments = async (_req: FastifyRequest, reply: FastifyReply) => {
  try {
    const documents = await prisma.document.findMany({ orderBy: { createdAt: "desc" } });
    return reply.send(documents);
  } catch (err) {
    console.error(err);
    return reply.code(500).send({ error: "Failed to fetch documents" });
  }
};
