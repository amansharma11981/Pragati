import { apiSuccess } from "@/lib/api-response";

export async function GET() {
  return apiSuccess({
    status: "ok",
    service: "pragati",
    timestamp: new Date().toISOString(),
  });
}
