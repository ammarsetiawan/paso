import { handleLogin } from "@/server/auth/handlers";

export async function POST(request) {
  return handleLogin(request);
}
