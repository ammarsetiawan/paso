import { handleLogout } from "@/server/auth/handlers";

export async function POST(request) {
  return handleLogout(request);
}
