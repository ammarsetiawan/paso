import { handleGetSession } from "@/server/auth/handlers";

export async function GET(request) {
  return handleGetSession(request);
}
