import { isAdminAuthenticated } from "@/lib/adminSession.js";
import { listTourDiscounts, createTourDiscount, DiscountsApiError } from "@/lib/adminApi.js";

export const prerender = false;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
  });
}

function errorResponse(err) {
  const status = err instanceof DiscountsApiError ? err.status : 500;
  const message = err instanceof DiscountsApiError ? err.message : "No se ha podido completar la operación.";
  return json({ error: "Error", message }, status);
}

export async function GET({ params, cookies }) {
  if (!isAdminAuthenticated(cookies)) return json({ message: "No autenticado." }, 401);
  try {
    return json(await listTourDiscounts(params.id));
  } catch (err) {
    return errorResponse(err);
  }
}

export async function POST({ params, request, cookies }) {
  if (!isAdminAuthenticated(cookies)) return json({ message: "No autenticado." }, 401);
  try {
    const payload = await request.json();
    return json(await createTourDiscount(params.id, payload), 201);
  } catch (err) {
    return errorResponse(err);
  }
}
