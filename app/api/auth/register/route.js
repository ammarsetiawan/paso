import { handleRegister } from "@/server/auth/handlers";

export async function POST(request) {
  return handleRegister(request);
}
