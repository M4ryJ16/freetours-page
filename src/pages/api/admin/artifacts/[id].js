import { updateArtifact, deleteArtifact } from "@/lib/adminApi.js";
import { respond } from "./_respond.js";

export const prerender = false;

export const PATCH = ({ cookies, params, request }) =>
  respond(cookies, async () => updateArtifact(params.id, await request.json()));
export const DELETE = ({ cookies, params }) => respond(cookies, () => deleteArtifact(params.id));
