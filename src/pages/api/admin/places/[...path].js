// Admin proxy for everything under /places (places, posts, post images).
// One catch-all route instead of a file per endpoint: the browser calls
//   /api/admin/places                     GET (list all) / POST (create)
//   /api/admin/places/:id                 GET / PATCH / DELETE
//   /api/admin/places/:id/posts           POST
//   /api/admin/places/:id/posts/:postId   PATCH / DELETE
//   /api/admin/places/:id/posts/:postId/images            POST
//   /api/admin/places/:id/posts/:postId/images/:linkId    PATCH / DELETE
// and this forwards it to the API with the secret keys attached.
//
// Unlike some of the other admin proxies it checks the admin session
// cookie itself, so it's protected even if no middleware covers /api/admin/*.
import { isAdminAuthenticated } from "@/lib/adminSession.js";
import { adminPlacesRequest, PlacesApiError } from "@/lib/adminApi.js";

export const prerender = false;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Only these path shapes are forwarded — keeps the proxy from being used
// to reach any other API route.
function isAllowedPath(segments) {
  if (segments.length === 0) return true;
  if (!UUID.test(segments[0])) return false;
  if (segments.length === 1) return true;
  if (segments[1] !== "posts") return false;
  if (segments.length === 2) return true;
  if (!UUID.test(segments[2])) return false;
  if (segments.length === 3) return true;
  if (segments[3] !== "images") return false;
  if (segments.length === 4) return true;
  return segments.length === 5 && UUID.test(segments[4]);
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
  });
}

async function handle({ params, request, cookies }) {
  if (!isAdminAuthenticated(cookies)) {
    return json({ message: "No autenticado." }, 401);
  }

  const segments = (params.path ?? "").split("/").filter(Boolean);
  if (!isAllowedPath(segments)) {
    return json({ message: "Ruta no válida." }, 404);
  }

  let body;
  if (request.method !== "GET" && request.method !== "DELETE") {
    try {
      body = await request.json();
    } catch {
      return json({ message: "Cuerpo de la solicitud no válido." }, 400);
    }
  }

  try {
    const data = await adminPlacesRequest(request.method, segments.join("/"), body);
    return json(data, request.method === "POST" ? 201 : 200);
  } catch (err) {
    if (err instanceof PlacesApiError) {
      return json({ message: err.message }, err.status >= 400 && err.status < 600 ? err.status : 502);
    }
    console.error("Error en el proxy de lugares", err);
    return json({ message: "No se ha podido completar la operación." }, 500);
  }
}

export const GET = handle;
export const POST = handle;
export const PATCH = handle;
export const DELETE = handle;
