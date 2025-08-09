import { FastifyReply, FastifyRequest } from "fastify";
import { prisma } from "../config/prisma";
import { z } from "zod";
import { compare, hash } from "../utils/hash";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

export async function register(req: FastifyRequest, reply: FastifyReply) {
  const parsed = credentialsSchema.safeParse(req.body);
  if (!parsed.success) {
    return reply.code(400).send({ error: "Validation error", details: parsed.error.issues });
  }

  const { email, password } = parsed.data;

  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return reply.code(409).send({ error: "Email already registered" });

  const user = await prisma.user.create({
    data: { email, passwordHash: await hash(password) }
  });

  return reply.code(201).send({ id: user.id, email: user.email });
}

export async function login(req: FastifyRequest, reply: FastifyReply) {
  const parsed = credentialsSchema.safeParse(req.body);
  if (!parsed.success) {
    return reply.code(400).send({ error: "Validation error", details: parsed.error.issues });
  }

  const { email, password } = parsed.data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return reply.code(401).send({ error: "Invalid credentials" });

  const ok = await compare(password, user.passwordHash);
  if (!ok) return reply.code(401).send({ error: "Invalid credentials" });

  // Type cast to avoid TS complaint depending on plugin types.
  const token = (reply as any).jwtSign({ sub: user.id, role: user.role });

  return reply.send({
    token,
    user: { id: user.id, email: user.email, role: user.role }
  });
}
