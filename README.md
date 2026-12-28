# העברת התחברות Google

הדומיין `dabeclick.vercel.app` רשום ב-Google Cloud. Google מחזירה אליו את המשתמש, והקוד כאן מעביר אותו ל-VoiceMaster.

1. ב-Vercel: Add New ← Project, ובוחרים את המאגר הזה.
2. Settings ← Domains ← Add: `dabeclick.vercel.app`.
3. לאתר נוסף: משתנה `ALLOWED_SITES` עם הדומיין שלו, ואז Redeploy.

ה-Client Secret לא נדרש כאן. מכניסים אותו רק בפרויקט של VoiceMaster.
