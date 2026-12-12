import { handleOAuthCallback } from "@/server/auth/handlers";

export async function GET(request) {
  return handleOAuthCallback(request);
}
