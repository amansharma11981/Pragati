import { apiSuccess } from "@/lib/api-response";

export async function GET() {
  return apiSuccess({
    status: "ok",
    service: "learntrack",
    timestamp: new Date().toISOString(),
  });
}
