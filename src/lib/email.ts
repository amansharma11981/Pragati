import { Resend } from "resend";
import { getServerEnv, requireServerEnv } from "@/lib/env";

let resendClient: Resend | null = null;

export function getResendClient(): Resend {
  if (resendClient) {
    return resendClient;
  }
  const apiKey = requireServerEnv("RESEND_API_KEY");
  resendClient = new Resend(apiKey);
  return resendClient;
}

export interface SendOtpEmailParams {
  to: string;
  code: string;
  expiresInMinutes: number;
}

export async function sendOtpEmail({ to, code, expiresInMinutes }: SendOtpEmailParams) {
  const client = getResendClient();
  const { EMAIL_FROM } = getServerEnv();

  return client.emails.send({
    from: EMAIL_FROM,
    to,
    subject: "Your LearnTrack verification code",
    text: `Your LearnTrack 6-digit verification code is: ${code}. It expires in ${expiresInMinutes} minutes.`,
  });
}
