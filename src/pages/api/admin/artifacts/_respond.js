import { isAdminAuthenticated } from "@/lib/adminSession.js";

export async function respond(cookies, action, status = 200) {
  if (!isAdminAuthenticated(cookies)) return Response.json({ message: "No autorizado." }, { status: 401 });
  try {
    return Response.json(await action(), { status });
  } catch (err) {
    return Response.json({ message: err.message }, { status: err.status ?? 500 });
  }
}
