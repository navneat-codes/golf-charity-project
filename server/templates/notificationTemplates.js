import { buildEmailHtml, escapeHtml } from "./baseTemplate.js";

export function systemUpdateTemplate({ userName, message }) {
  const safeMessage = escapeHtml(message);

  return buildEmailHtml({
    preheader: "A new system update is available.",
    title: "System Update",
    greetingName: userName,
    intro: "We have an important update for your account.",
    bodyHtml: `<p class="text">${safeMessage}</p>`,
  });
}

export function drawResultTemplate({ userName, result }) {
  const safeDrawName = escapeHtml(result?.drawName || "Latest Draw");
  const safeStatus = escapeHtml(result?.status || "Updated");
  const safeSummary = escapeHtml(result?.summary || "Draw results are now available.");

  return buildEmailHtml({
    preheader: "Your draw results are now available.",
    title: "Draw Results",
    greetingName: userName,
    intro: `${safeDrawName} has been finalized.`,
    bodyHtml: `
      <p class="text">${safeSummary}</p>
      <ul>
        <li><strong>Draw:</strong> ${safeDrawName}</li>
        <li><strong>Status:</strong> ${safeStatus}</li>
      </ul>
    `,
  });
}

export function winnerTemplate({ userName, prizeDetails }) {
  const safeTournament = escapeHtml(prizeDetails?.tournament || "Current Event");
  const safePrize = escapeHtml(prizeDetails?.prize || "Prize details available in dashboard");
  const safePosition = escapeHtml(prizeDetails?.position || "Winner");

  return buildEmailHtml({
    preheader: "You have a new winner alert.",
    title: "Winner Alert",
    greetingName: userName,
    intro: "Congratulations! You have a winner notification.",
    bodyHtml: `
      <ul>
        <li><strong>Event:</strong> ${safeTournament}</li>
        <li><strong>Result:</strong> ${safePosition}</li>
        <li><strong>Prize:</strong> ${safePrize}</li>
      </ul>
    `,
  });
}
