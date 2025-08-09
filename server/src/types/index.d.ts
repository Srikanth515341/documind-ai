// Minimal augmentation so TypeScript doesn't complain about jwt helpers.
import "fastify";

declare module "fastify" {
  interface FastifyRequest {
    jwtVerify(): Promise<void>;
  }
  interface FastifyReply {
    jwtSign(payload: any): string;
  }
}
