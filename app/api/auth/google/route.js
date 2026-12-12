import { handleGoogleOAuth } from "@/server/auth/handlers";

export async function POST(request) {
  return handleGoogleOAuth(request);
}
