import { Resend } from "resend";
import { env } from "../config/env.js";
import {
  drawResultTemplate,
  systemUpdateTemplate,
  winnerTemplate,
} from "../templates/notificationTemplates.js";

const resend = new Resend(env.RESEND_API_KEY);

async function sendEmail({ to, subject, html }) {
  try {
    const result = await resend.emails.send({
      from: env.EMAIL_FROM,
      to,
      subject,
      html,
    });

    return { success: true, id: result.data?.id || null };
  } catch (error) {
    console.error("Resend email failed:", error);
    return {
      success: false,
      error: error?.message || "Failed to send email",
    };
  }
}

export async function sendSystemUpdateEmail(userEmail, message, userName = "there") {
  const html = systemUpdateTemplate({ userName, message });
  return sendEmail({
    to: userEmail,
    subject: "System Update - Golf Platform",
    html,
  });
}

export async function sendDrawResultEmail(userEmail, result, userName = "there") {
  const html = drawResultTemplate({ userName, result });
  return sendEmail({
    to: userEmail,
    subject: `Draw Result - ${result?.drawName || "Golf Platform"}`,
    html,
  });
}

export async function sendWinnerEmail(userEmail, prizeDetails, userName = "there") {
  const html = winnerTemplate({ userName, prizeDetails });
  return sendEmail({
    to: userEmail,
    subject: "Winner Alert - Golf Platform",
    html,
  });
}
