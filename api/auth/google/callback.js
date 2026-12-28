// Google מחזירה לכאן את המשתמש, והקוד מעביר אותו לאתר שממנו יצא. שום דבר לא נשמר כאן.
const SITES = ["voicemaster-studio.vercel.app"];
/** אתרים נוספים: במשתנה ALLOWED_SITES ב-Vercel, דומיינים מופרדים בפסיק. */
const allowed = () => [...SITES, ...String(process.env.ALLOWED_SITES || "").split(",")].map((s) => s.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "")).filter(Boolean);

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Referrer-Policy", "no-referrer");
  const url = new URL(req.url, "https://relay.invalid"), state = url.searchParams.get("state") || "";
  const host = Buffer.from(state.split(".")[1] || "", "base64url").toString("utf8").toLowerCase();
  // רק אתרים מהרשימה, כדי שאתר זר לא יוכל להשתמש בהעברה.
  if (!allowed().includes(host)) {
    res.statusCode = 400;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.end('<!doctype html><html lang="he" dir="rtl"><meta charset="utf-8"><title>לא ניתן להמשיך</title><p>לא ניתן להמשיך את ההתחברות. חזרו לאתר ונסו שוב.</p></html>');
  }
  const target = new URL(`https://${host}/api/google/callback`);
  for (const name of ["code", "state", "error"]) { const value = url.searchParams.get(name); if (value) target.searchParams.set(name, value); }
  res.statusCode = 302;
  res.setHeader("Location", target.href);
  return res.end();
}
