import { listArtifacts, createArtifact } from "@/lib/adminApi.js";
import { respond } from "./_respond.js";

export const prerender = false;

export const GET = ({ cookies }) => respond(cookies, listArtifacts);
export const POST = ({ cookies, request }) =>
  respond(cookies, async () => createArtifact(await request.json()), 201);
