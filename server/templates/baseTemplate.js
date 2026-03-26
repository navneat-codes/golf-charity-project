function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function buildEmailHtml({ preheader, title, greetingName, intro, bodyHtml, cta }) {
  const safeName = escapeHtml(greetingName || "there");
  const safeTitle = escapeHtml(title);
  const safeIntro = escapeHtml(intro);
  const safePreheader = escapeHtml(preheader || "");
  const ctaHtml = cta?.url
    ? `<a href="${escapeHtml(cta.url)}" style="display:inline-block;background:#0f766e;color:#ffffff;padding:12px 18px;border-radius:8px;text-decoration:none;font-weight:600;">${escapeHtml(cta.label || "View details")}</a>`
    : "";

  return `
<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${safeTitle}</title>
    <style>
      body { margin: 0; padding: 0; background: #f4f6fb; font-family: Inter, Arial, sans-serif; color: #111827; }
      .container { max-width: 620px; margin: 0 auto; padding: 24px; }
      .card { background: #ffffff; border-radius: 14px; padding: 28px; box-shadow: 0 8px 30px rgba(15, 23, 42, 0.08); }
      .preheader { display: none; max-height: 0; overflow: hidden; opacity: 0; color: transparent; }
      .title { font-size: 24px; font-weight: 700; margin: 0 0 10px; color: #0f172a; }
      .text { font-size: 15px; line-height: 1.65; margin: 0 0 16px; color: #334155; }
      .footer { font-size: 12px; color: #64748b; margin-top: 22px; }
      .pill { display: inline-block; background: #ecfeff; color: #115e59; border-radius: 999px; padding: 5px 11px; font-size: 12px; font-weight: 600; margin-bottom: 14px; }
      ul { margin: 8px 0 16px 20px; color: #334155; padding: 0; }
      li { margin: 6px 0; }
    </style>
  </head>
  <body>
    <div class="preheader">${safePreheader}</div>
    <div class="container">
      <div class="card">
        <div class="pill">Golf Platform Notification</div>
        <h1 class="title">${safeTitle}</h1>
        <p class="text">Hi ${safeName},</p>
        <p class="text">${safeIntro}</p>
        ${bodyHtml}
        ${ctaHtml ? `<p style="margin: 20px 0 0">${ctaHtml}</p>` : ""}
        <p class="footer">This is an automated message from Golf Platform. Please do not reply to this email.</p>
      </div>
    </div>
  </body>
</html>`;
}

export { escapeHtml };
