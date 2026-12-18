// Public, read-only proxy so the map page can load a place's mini-blog
// (posts + images) from the browser without exposing API_KEY.
import { getPlace, PlacesApiError } from "@/lib/api.js";

export const prerender = false;

const ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,159}$/i;

export async function GET({ params }) {
  const id = params.id ?? "";
  if (!ID_PATTERN.test(id)) {
    return json({ message: "Identificador no válido." }, 400);
  }

  try {
    const place = await getPlace(id);
    return json(place, 200, { "Cache-Control": "public, max-age=60" });
  } catch (err) {
    if (err instanceof PlacesApiError) {
      const message = err.status === 404 ? "Este lugar ya no está disponible." : "No se ha podido cargar el lugar.";
      return json({ message }, err.status === 404 ? 404 : 502);
    }
    console.error("Failed to load place", err);
    return json({ message: "No se ha podido cargar el lugar." }, 500);
  }
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...extraHeaders }
  });
}
